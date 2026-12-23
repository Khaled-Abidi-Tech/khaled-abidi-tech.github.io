using System.Globalization;
using Npgsql;

var builder = WebApplication.CreateBuilder(args);

// Public mode cannot access the local database or accept user-submitted applications.
// Only fixed, fictional examples are served. Local CRUD remains bound to loopback.
var mode = builder.Configuration["JobTrack:Mode"] ?? "Local";
if (mode == "PublicDemo")
{
    var port = int.TryParse(builder.Configuration["PORT"], out var configuredPort)
        && configuredPort is > 0 and <= 65535 ? configuredPort : 10000;
    builder.WebHost.UseUrls($"http://0.0.0.0:{port}");
    builder.Services.AddCors(options => options.AddDefaultPolicy(policy =>
        policy.WithOrigins("https://khaled-abidi-tech.github.io", "http://localhost:3000", "http://127.0.0.1:3000")
            .WithMethods("GET").AllowAnyHeader()));
    var demo = builder.Build();
    demo.UseCors();
    demo.MapGet("/health", () => Results.Ok(new { status = "ready", mode = "public-demo", acceptsApplications = false }));
    demo.MapGet("/samples", () => Results.Ok(new[] {
        new Entry(Guid.Parse("10000000-0000-0000-0000-000000000001"), "Demo Studio", "Software Co-op", "applied", "", "Review sample posting"),
        new Entry(Guid.Parse("10000000-0000-0000-0000-000000000002"), "Demo Labs", "Developer Intern", "interview", "", "Prepare sample interview")
    }));
    demo.Run();
    return;
}
if (mode != "Local") throw new InvalidOperationException("Unknown JobTrack mode.");

// This prototype is single-user, local-only. Do not expose local mode to the internet.
builder.WebHost.UseUrls("http://127.0.0.1:5088");
var connectionString = builder.Configuration.GetConnectionString("JobTrack")
    ?? throw new InvalidOperationException("Set ConnectionStrings__JobTrack.");
builder.Services.AddSingleton(NpgsqlDataSource.Create(connectionString));
builder.Services.AddCors(options => options.AddDefaultPolicy(policy =>
    policy.WithOrigins("http://localhost:3000", "http://127.0.0.1:3000")
        .WithMethods("GET", "POST", "PUT", "DELETE").AllowAnyHeader()));
var app = builder.Build();
app.UseCors();

await using (var connection = await app.Services.GetRequiredService<NpgsqlDataSource>().OpenConnectionAsync())
{
    await using var command = new NpgsqlCommand("""
        CREATE TABLE IF NOT EXISTS applications (
            id uuid PRIMARY KEY,
            company varchar(100) NOT NULL CHECK (length(trim(company)) > 0),
            role varchar(120) NOT NULL CHECK (length(trim(role)) > 0),
            status varchar(12) NOT NULL CHECK (status IN ('saved','applied','interview','offer','closed')),
            deadline date,
            next_action varchar(200) NOT NULL DEFAULT '',
            created_at timestamptz NOT NULL DEFAULT now()
        );
        """, connection);
    await command.ExecuteNonQueryAsync();
}

app.MapGet("/health", () => Results.Ok(new { status = "ready" }));
app.MapGet("/applications", async (NpgsqlDataSource db) =>
{
    var items = new List<Entry>();
    await using var cmd = db.CreateCommand("SELECT id, company, role, status, deadline, next_action FROM applications ORDER BY created_at DESC");
    await using var reader = await cmd.ExecuteReaderAsync();
    while (await reader.ReadAsync())
    {
        items.Add(new Entry(reader.GetGuid(0), reader.GetString(1), reader.GetString(2), reader.GetString(3),
            reader.IsDBNull(4) ? "" : reader.GetFieldValue<DateOnly>(4).ToString("yyyy-MM-dd", CultureInfo.InvariantCulture), reader.GetString(5)));
    }
    return Results.Ok(items);
});

app.MapPost("/applications", async (Draft draft, NpgsqlDataSource db) =>
{
    if (!TryValidate(draft, out var clean, out var date)) return Results.BadRequest(new { error = "Invalid application" });
    var id = Guid.NewGuid();
    await using var cmd = db.CreateCommand("INSERT INTO applications(id, company, role, status, deadline, next_action) VALUES ($1,$2,$3,$4,$5,$6)");
    AddParameters(cmd, id, clean, date);
    await cmd.ExecuteNonQueryAsync();
    return Results.Json(new Entry(id, clean.Company!, clean.Role!, clean.Status!, clean.Deadline ?? "", clean.NextAction!), statusCode: 201);
});

app.MapPut("/applications/{id:guid}", async (Guid id, Draft draft, NpgsqlDataSource db) =>
{
    if (!TryValidate(draft, out var clean, out var date)) return Results.BadRequest(new { error = "Invalid application" });
    await using var cmd = db.CreateCommand("UPDATE applications SET company=$2, role=$3, status=$4, deadline=$5, next_action=$6 WHERE id=$1");
    AddParameters(cmd, id, clean, date);
    if (await cmd.ExecuteNonQueryAsync() == 0) return Results.NotFound();
    return Results.Ok(new Entry(id, clean.Company!, clean.Role!, clean.Status!, clean.Deadline ?? "", clean.NextAction!));
});

app.MapDelete("/applications/{id:guid}", async (Guid id, NpgsqlDataSource db) =>
{
    await using var cmd = db.CreateCommand("DELETE FROM applications WHERE id=$1");
    cmd.Parameters.Add(new NpgsqlParameter { Value = id });
    return await cmd.ExecuteNonQueryAsync() == 0 ? Results.NotFound() : Results.NoContent();
});
app.Run();

static bool TryValidate(Draft input, out Draft clean, out DateOnly? date)
{
    clean = input with { Company = input.Company?.Trim(), Role = input.Role?.Trim(), NextAction = input.NextAction?.Trim() ?? "" };
    date = null;
    if (clean.Company is not { Length: > 0 and <= 100 } || clean.Role is not { Length: > 0 and <= 120 }
        || clean.NextAction.Length > 200 || clean.Status is not ("saved" or "applied" or "interview" or "offer" or "closed"))
        return false;
    if (!string.IsNullOrEmpty(clean.Deadline))
    {
        if (!DateOnly.TryParseExact(clean.Deadline, "yyyy-MM-dd", CultureInfo.InvariantCulture, DateTimeStyles.None, out var parsed))
            return false;
        date = parsed;
    }
    return true;
}

static void AddParameters(NpgsqlCommand cmd, Guid id, Draft draft, DateOnly? date)
{
    cmd.Parameters.Add(new NpgsqlParameter { Value = id });
    cmd.Parameters.Add(new NpgsqlParameter { Value = draft.Company! });
    cmd.Parameters.Add(new NpgsqlParameter { Value = draft.Role! });
    cmd.Parameters.Add(new NpgsqlParameter { Value = draft.Status! });
    cmd.Parameters.Add(new NpgsqlParameter { NpgsqlDbType = NpgsqlTypes.NpgsqlDbType.Date, Value = date.HasValue ? (object)date.Value : DBNull.Value });
    cmd.Parameters.Add(new NpgsqlParameter { Value = draft.NextAction! });
}

record Draft(string? Company, string? Role, string? Status, string? Deadline, string? NextAction);
record Entry(Guid Id, string Company, string Role, string Status, string Deadline, string NextAction);
