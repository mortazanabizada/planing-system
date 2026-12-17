# Northstar 2027

A local-first personal development management system for 2027. It combines strategic goals, daily planning, flexible scheduling, seven development areas, coaching, analytics, and backups in one private application.

## Run locally

```powershell
npm.cmd install
npm.cmd run dev
```

Open the address printed by Vite (normally `http://localhost:5173`). Data is saved automatically in the browser on this computer.

## Quality checks

```powershell
npm.cmd run test
npm.cmd run build
```

## Data safety

Use **Settings → Data & backup → Export backup** regularly. The exported JSON file contains the entire workspace and can be restored using **Import backup**.
