const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

const allUsers = [
    { firstname: 'John',  lastname: 'Smith',     score: 10 },
    { firstname: 'Anna',  lastname: 'Brown',     score: 15 },
    { firstname: 'Mike',  lastname: 'Johnson',   score: 20 },
    { firstname: 'Kate',  lastname: 'Wilson',    score: 12 },
    { firstname: 'Bob',   lastname: 'Miller',    score: 18 },
    { firstname: 'Lisa',  lastname: 'Taylor',    score: 22 },
    { firstname: 'Tom',   lastname: 'Anderson',  score: 9  },
    { firstname: 'Sara',  lastname: 'Thomas',    score: 13 },
    { firstname: 'Alex',  lastname: 'Jackson',   score: 17 },
    { firstname: 'Adam',  lastname: 'Turner',    score: 19 },
    { firstname: 'Jake',  lastname: 'Brooks',    score: 14 },
    { firstname: 'Tara',  lastname: 'Brigs',     score: 16 },
    { firstname: 'Lana',  lastname: 'Scott',     score: 11 },
    { firstname: 'Sara',  lastname: 'Boyd',      score: 21 },
    { firstname: 'Zoe',   lastname: 'Myers',     score: 23 },
    { firstname: 'Max',   lastname: 'Hass',      score: 8  },
    { firstname: 'Emma',  lastname: 'Stone',     score: 25 },
    { firstname: 'Mark',  lastname: 'Five',      score: 7  },
    { firstname: 'Kent',  lastname: 'Carter',    score: 24 },
    { firstname: 'Brad',  lastname: 'Nolan',     score: 5  }
];

app.use(express.static(path.join(__dirname, 'public')));

function getRandomUsers() {
    const copy = allUsers.slice();
    const result = [];

    while (result.length < 10 && copy.length > 0) {
        const index = Math.floor(Math.random() * copy.length);
        const user = copy.splice(index, 1)[0];
        result.push(user);
    }

    return result;
}

app.get('/api/users', function (req, res) {
    let users = getRandomUsers();

    const sortBy = req.query.sortBy;
    const direction = req.query.direction;

    if (sortBy === 'firstname' || sortBy === 'lastname') {
        users.sort(function (a, b) {
            const aText = a[sortBy].toLowerCase();
            const bText = b[sortBy].toLowerCase();

            if (aText < bText) return -1;
            if (aText > bText) return 1;
            return 0;
        });

        if (direction === 'desc') {
            users.reverse();
        }
    }

    res.json(users);
});

app.get('/api/users/new', function (req, res) {
    const newUsers = allUsers.slice(0, 5);
    res.json(newUsers);
});

app.get('/api/gallery', function (req, res) {
    const images = [
        '/gallery/img1.jpg',
        '/gallery/img2.jpg',
        '/gallery/img3.jpg'
    ];
    res.json({ images: images });
});

let isFirstWeatherRequest = true;

app.get('/weather', function (req, res) {
    let temp;

    if (isFirstWeatherRequest) {
        temp = 12;
        isFirstWeatherRequest = false;
    } else {
        temp = Math.floor(Math.random() * 31);
    }

    res.json({
        city: 'Kyiv',
        temperature: temp
    });
});

app.listen(PORT, function () {
    console.log('Server is running on http://localhost:' + PORT);
});