# boot-dev-aggregator

This project is focused in a RSS feed aggregator in TypesCript called "Gator". It is part of the Backend path of Boot.dev course.

It is a CLI tool that allows users to:

- Add RSS feeds from across the internet to be collected

- Store the collected posts in a PostgreSQL database

- Follow and unfollow RSS feeds that other users have added

- View summaries of the aggregated posts in the terminal, with a link to the full post

## Node
This project will use NVM as it's Node.js version manager. The Node.js version is set to:
v22.15.0

### Note: There's no user-based authentication for this app. If someone has the database credentials, they can act as any user.

# Cofnig file
This project is dependent of a configuration file. It must live in the home folder with the name ``.gatorconfig.json``

The config file is a JSON object that contains the current username and the database link connector. In this case Postgres is being used.
```
{
  "db_url":"postgres://postgres:password@localhost:5432/db_name?sslmode=disable",
  "current_user_name":"username"
}
```

# Commands
aggregator is a CLI program and uses commands to interact with Database and fetch RSS feeds. All commands can be run using
```
npm run start <command>
```
 Here are a list of available commands and its explanation:

* The command ``register`` accepts a ``username`` string argument. The ``username`` will be stored in the database and be set in the config file.
```
register <username>
```

* The command ``login`` accepts a ``username`` string argument. The user will be fetched from database and set to the config file.
```
login <username>
```

* The command ``reset`` accepts no arguments. This command will clean the database. Mostly used for manual test.
```
reset
```

* The command ``users`` accepts no arguments. List all users in database.
```
users
```

* The command ``addfeed`` accepts two string arguments, the ``feed_name`` and the ``feed_url``. Creates and links the feed to the current user logged in.
```
addfeed <feed_name> <feed_url>
```

* The command ``feeds`` accepts no arguments. List all feeds regiter in database.
```
feeds
```

* The command ``follow`` accepts a ``feed_url`` string argument. Gets the feed by url in database and link with the current user logged in.
```
follow <feed_url>
```
* The command ``unfollow`` accepts a ``feed_url`` string argument. Unfollow the feed if current user is following.
```
unfollow <feed_url>
```

* The command ``following`` accepts no argument. List all feeds followed by the current user.
```
following
```

* The command ``browser`` accepts the optional string argument ``limit``. List all posts from feeds followed by the current user to a maximum of ``limit`` posts.
```
browser <limit>
```

* The command ``agg`` accepts a ``time_interval`` string in the set of ``1ms, 1s, 1m, 1h``. It is responsable to fetch the user's RSS and save in the database. The fetch will happen each ``tim_interval``. This command will lock the terminal untill a ``SIGINT`` signal happens.
```
agg <time_interval>
```
