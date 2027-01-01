# Todo Backend
## Exercise 2.2: The project, step 8

Created a backend service for storing todos in memory.
 GET /todos returns the todo list.
 POST /todos creates a new todo.
 Uses Kubernetes Service for communication with Todo App.

## Exercise 2.4: The project, step 9
Moved Todo Backend resources to the `project` namespace.

## Exercise 2.6: The project, step 10
Moved application configuration to environment variables.

## Exercise 2.8: The project, step 11

Replaced in-memory todo storage with PostgreSQL.
PostgreSQL runs as a StatefulSet with one replica and persistent storage.
The backend reads and saves todos in the PostgreSQL database.
The database password is supplied through a Kubernetes Secret.

## Exercise 2.9: The project, step 12
Added a CronJob that runs every hour and creates a todo with a random Wikipedia article URL.
