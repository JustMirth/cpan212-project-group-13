# cpan212-project-group-13

## M6 Requirements (Final README )

# app name and a short description
Our app name is PushApp.
PushApp helps setup an easy way to create and track exercise routines whilst preventing overlap of exercises, allowing users to create an easy progress ramp as they go on. Users can search for different exercises and add those to their previous and future routines, and store them.

# live web and API URLs (the Vercel production domain; preview and deployment-specific Vercel URLs ask visitors to log in)
- Live Web URL (Vercel): https://cpan212-project-group-13.vercel.app/
- API URL (Render): https://cpan212-project-group-13.onrender.com/

# members and what each built
Mitchell Callaghan (JustMirth)
    - project and repository setup
    - Express API, CRUD, routes
    - Next.js pages overall foundation and design
    - MongoDB filtering, sorting, pagination
    - UI styling
Judd Lawrence (julato)
    - External WGER API integration and caching
    - Overall exercise forms; creation and editing, adding and removal
    - Provided seed script and setup instructions
    - Tested API testing, Helmet, rate limiting
    - Documented READMEs
Mohamed Salad (mohamedS-N10015122)
    - Handling loading, empty, error states
    - Configured MongoDB connection
    - Handled model and authentication endpoints
    - Setup deployment using Render, MongoDB, Vercel

# the tech stack
JavaScript
Node.js
Next.js
React
Express
MongoDB
Render
Vercel
WGER API

# how to run it locally (both apps, environment variables for each, the seed command)
1. Clone project repository
2. Open two terminals within project folder
    For the first one, change directory to api
        then make sure you have a .env file containing:
        - PORT=4000
        - MONGODB_URI=MongoDB_string
        - SESSION_SECRET=session_secret
        - NODE_ENV=development
    For the second, change directory to web
        then make sure you have a .env file containing:
        - API_URL=http://localhost:4000
3. For both terminals respectively, run
    npm install
    npm run dev
4. Whilst keeping both terminals open and running, enter URL [http](http://localhost:3000/workouts) to interact with page

# test account
- email: owner@example.com
- password: fakeownerpassword

# the presentation video link
*place link here*

# known problems
Judd - a problem I've encountered is that when running npm run dev, I would encounter a cautionary statement that says "slow filsystem detected." So it does still run successfully but it is just maybe slower. After looking up reddit forums, it is heavily implied that it is on user hardware so its on me. 

# AI use
Judd
 I used chatgpt to help debug and find errors within code for the most part, along with reminders on how to write some helper code, whilst helping me gain a solid understanding to methods and functions I have trouble remembering



# M2 Unlisted Demo
https://www.youtube.com/watch?v=aqctEl2o5Xk

# M3 Unlisted Demos

Mitchell:
https://www.youtube.com/watch?v=UU99-F7K-Vo

Mohamed:
https://www.youtube.com/watch?v=7m326fdObWY

Judd:
https://www.youtube.com/watch?v=rJ54Vc5OWPI

## M4 Set up
# how to set MONGODB_URI
    To set up MONGODB_URI, first acquire unique mongoDB atlas connection string. Afterwards, create an env. file under /api folder. Lastly, input the following:

    PORT=4000
    MONGODB_URI=<your MongoDB link>

# how to run the seed
    Once you have set up MONGODB_URI in your own .env file, run npm install in your terminal once again under the api folder to install newly added dependencies, in this case, a new script command called seed. After that, you can run npm run seed to proceed.

# query parameters the list endpoint accepts (as of M4)
    `GET /api/workouts` answers these query parameters:

    | Parameter | Default | Rules |
    |---|---|---|
    | `status` | filter workouts by status | `planned`, `completed`, `cancelled` |
    | `sort` | choose the sort field and direction | `date`, `-date`, `name`, `-name`, `createdAt`, `-createdAt` |
    | `page` | choose which page to display | positive integer; defaults to `1` |
    | `limit` | choose how many workouts per page | Positive integer up to `50`; defaults to `10` |

# M6 Unlisted Full Site Walkthrough
- https://youtu.be/snDI3B1_vXM
