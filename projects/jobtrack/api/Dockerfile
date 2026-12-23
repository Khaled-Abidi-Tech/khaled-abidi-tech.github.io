FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY JobTrack.Api.csproj ./
RUN dotnet restore JobTrack.Api.csproj
COPY . .
RUN dotnet publish JobTrack.Api.csproj -c Release -o /out --no-restore
FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /out .
ENV JobTrack__Mode=PublicDemo
ENV PORT=10000
EXPOSE 10000
USER $APP_UID
ENTRYPOINT ["dotnet", "JobTrack.Api.dll"]
