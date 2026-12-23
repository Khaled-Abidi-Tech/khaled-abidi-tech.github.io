#!/usr/bin/env bash
set -euo pipefail
for file in out/Khaled-Abidi-CV-ATS.pdf out/Khaled-Abidi-CV-ATS-FR.pdf; do
  test -s "$file"
  pdfinfo "$file" | grep -Eq '^Pages:[[:space:]]+1$'
  text=$(pdftotext "$file" -)
  for term in 'Khaled Abidi' '2758272@collegelacite.ca' 'linkedin.com/in/khaled-abidi' 'khaled-abidi-tech.github.io' 'Collège La Cité' 'CitéHub' 'SQL' 'Kotlin'; do
    grep -Fq "$term" <<<"$text"
  done
  if [[ "$file" == *-FR.pdf ]]; then
    for section in 'PROFIL PROFESSIONNEL' 'COMPÉTENCES TECHNIQUES' 'FORMATION' 'PROJETS SÉLECTIONNÉS'; do grep -Fq "$section" <<<"$text"; done
  else
    for section in 'PROFESSIONAL PROFILE' 'TECHNICAL SKILLS' 'EDUCATION' 'SELECTED PROJECTS'; do grep -Fq "$section" <<<"$text"; done
  fi
  echo "ATS extraction and one-page structure passed: $file"
done
