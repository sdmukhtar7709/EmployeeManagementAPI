# EmployeeManagementAPI

A small ASP.NET Core Web API project with:

- A simple Employees API (`/api/employees`)
- A tiny frontend UI in `wwwroot/` that fetches staff data from the API

This is intentionally beginner-friendly and uses an in-memory list (no database).

## Project structure

```
EmployeeManagementAPI/
	Controllers/
		EmployeesController.cs
	Models/
		Employee.cs
	wwwroot/
		index.html
		style.css
		script.js
	Program.cs
	EmployeeManagementAPI.csproj
	README.md
```

## Requirements

- .NET SDK 8.x (or compatible)

## Run the project

From the project folder:

```bash
dotnet restore
dotnet run
```

When it starts, you’ll see something like:

```
Now listening on: http://localhost:5000
```

Open these URLs:

- UI (static frontend): `http://localhost:5000/`
- Swagger: `http://localhost:5000/swagger`
- API: `http://localhost:5000/api/employees`

## Frontend (wwwroot)

The frontend is a single-page demo:

- `wwwroot/index.html` — simple Hotel Management layout
- `wwwroot/style.css` — minimal styles (cards, grid, light colors)
- `wwwroot/script.js` — calls `fetch('/api/employees')` and renders employee cards

No frameworks are used.

## API: Employees

Base URL:

- `GET /api/employees`

Returns a JSON array like:

```json
[
	{ "id": 1, "name": "John", "department": "IT", "salary": 50000 },
	{ "id": 2, "name": "Sara", "department": "HR", "salary": 45000 }
]
```

Other endpoints (simple demo behavior):

- `GET /api/employees/{id}`
- `POST /api/employees`
- `DELETE /api/employees/{id}`

Example POST body:

```json
{ "id": 3, "name": "Amina", "department": "Front Desk", "salary": 38000 }
```

## Notes / Troubleshooting

- If `dotnet build` fails with a “file is being used by another process”, stop any running `EmployeeManagementAPI` process and try again.
- If you see a warning about HTTPS redirect port, you can still use the HTTP URL (`http://localhost:5000/`).

