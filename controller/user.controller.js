

// Endpoint: GET /users/:id
//  Description: Returns the profile and current star count of the user with the given ID.

let users = [
    {
        id: 1,
        name: "a",
        stars: 0,
        email: "a@gmail.com"
    },
    {
        id: 2,
        name: "b",
        stars: 0,
        email: "b@gmail.com"
    },
    {
        id: 3,
        name: "c",
        stars: 0,
        email: "c@gmail.com"
    },
    {
        id: 4,
        name: "d",
        stars: 0,
        email: "d@gmail.com"
    },
    {
        id: 5,
        name: "e",
        stars: 0,
        email: "e@gmail.com"
    }, {
        id: 6,
        name: "f",
        stars: 0,
        email: "f@gmail.com"
    },
    {
        id: 7,
        name: "g",
        stars: 0,
        email: "g@gmail.com"
    },
    {
        id: 8,
        name: "h",
        stars: 0,
        email: "h@gmail.com"
    },
    {
        id: 9,
        name: "i",
        stars: 0,
        email: "i@gmail.com"
    },
    {
        id: 10,
        name: "j",
        stars: 0,
        email: "j@gmail.com"
    }, {
        id: 10,
        name: "k",
        stars: 0,
        email: "k@gmail.com"
    }
]

export const getUserById = (req, res) => {
    try {
        const id = parseInt(req.params.id);

        const user = users.find(u => u.id === id);

        if (!user) {
            return res.status(404).json({ Message: "User not found!! please check" });
        }

        return res.status(200).json({ message: "User found", user });


    } catch (error) {
        console.log(error);

        return res.status(500).json({ message: "Internal server Error" });
    }
}


// 2. Award Stars (Mandatory)
// A. Core Mandatory Requirement
// Endpoint: POST /users/:id/award

export const awardStarToUser = (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const stars = req.body.stars_to_award;

        const user = users.find(u => u.id === id);

        if (!user) {
            return res.status(404).json({ Message: "User not found!! please check" });
        }

        if (stars > 100 || stars < 0) {
            return res.status(400).json({ message: "Starts count should be from 0 to 100" });
        }

        user.stars = stars;


        return res.status(201).json({ message: "Starts awarded to the user" });


    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server Error" });
    }
}



// 3. Get All Users (Mandatory Core Requirement + Optional Pagination Bonus)
// A. Core Mandatory Requirement
// Endpoint: GET /users
//  	Description: Returns the full list of users, sorted in descending order by star count.
// B. Optional Bonus: Pagination
// Add pagination capability to the GET /users endpoint using the query parameters page and limit.


export const getAllUser = (req, res) => {
    try {

        const page = 1;
        const limit = 10;

        const skip = (page - 1) * limit;

        const paginatedUsers = users.slice(skip, skip + limit);

        const sortedUsers = [...paginatedUsers].sort((a, b) => b.stars - a.stars);

        const totalPages = Math.ceil(users.length / limit);

        res.status(200).json({
            users: sortedUsers,
            currentPage: page,
            totalPages: totalPages,
            totalUsers: users.length,
            limit: limit
        });


        // return res.status(200).json({ message: "All_users", users });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}
