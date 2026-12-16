## M1

### Mitchell Callaghan
- Setup Repo (#8)
- Created Problems and Users (#1)
- Created Features (#2)
- Created Data Model Draft (#4)
- Wireframes (#6)

### Judd Torres
- #3 External API
- #5 Endpoint list


## M2

### Mitchell Callaghan
- Setup Node.js (#1)
- Setup CRUD functionality (#2)
- Setup Routers (#3)
- Setup Validators (#4)
- Made 2 universal error handlers for 500 errors and 404 errors not covered in the controllers (#5)
- Status Codes (#6)

### Judd Torres
- Setup wger.js to fetch from external API (#7)
- Wrote curl tests (with help of Mitchell) (#8)
- Wrote how to run API, environment variables, and table of endpoints section in README.md (#9)


## M3

### Mitchell Callaghan
- Setup Next.js (#1)
- Made pages, pulling data from API (#2 and #3)
- Made next.config rewrite path to not include local host (#4)
- Made shared state banner notification for deleted workouts (#7)

### Judd Torres
- Made create and edit forms (#5)
- Created steps to explain how to run application (#9)

### Mohamed Salad
- Made Loading, empty and error states. (#6)



## M4

### Mitchell Callaghan
- Made Models to hold data in MongoDB (#2)
- Made related models (#3)
- Made validation errors (#4)
- Created filter and pagination options, and implented them on site for users (#5 and #6)

### Mohamed Salad
- Connects before listening, shows fail message without `MONGODB_URI`, sets sanitizeFilter and updated .env.example (#1)

### Judd Torres
- Created scripts folder for seed.js, modified package.json to enable npm run seed command (#7)
- Completed instructions to set MONGODB_URI, how to run seed, and list which quiery parameters that endpoint accepts (#8)

## M5

### Mohamed Salad
- Made user model with passwords limited to atleast 8 characters and at most 72 bytes (#1)
- Made auth endpoints to `/api/auth` to register, login, logout and me with returns a signed in user or 401. Same error code for wrong email or password


### Mitchell Callaghan
- Created Sessions that regenerate on Login and won't start without Session_secret. (#3)
- Created Ownership and Admin Roles for Workouts (#5)
- Setup FrontEnd Authority, requiring a user to either be the owner or an Admin to edit/delete a workout. (#6)

### Judd Torres
- installed and implemented helmet() (#7)
- added rate limiting to register and login routes, and tested 429 when limit is passed (#8)
- confirmed keys, strings, passwords, etc. are not accessible throughout repo (#9)
- completed curl tests successfully, adding auth requests, and updating new setup instructions and environmental variables (#10)

## M6

### Mitchell Callaghan
- Re-did UI/Styling of Site (and for mobile) (#11)
- Added new feature of second workout feed where you can add other users workouts to view

### Mohamed Salad
API on render with `app.set('trust proxy', 1)`, Database on Atlas using `0.0.0.0/0`, Web on Vercel and entire thing works (#1-4)

### Judd Torres
- Implemented adding, editing, and removing exercise forms (long overdue)
- Validated test account (#5)
- Updated overall documentation of ROOT READDME with M6 requirements (#6)
