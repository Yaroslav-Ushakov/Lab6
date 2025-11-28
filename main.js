window.onload = init;

function init() {
    const root = document.getElementById('main');

    const header = document.createElement('header');
    const mainSection = document.createElement('main');
    const footer = document.createElement('footer');

    root.appendChild(header);
    root.appendChild(mainSection);
    root.appendChild(footer);

    const headerButtonsNames = ['User Rating', 'News', 'Contacts', 'About', 'Gallery'];
    const headerContainer = document.createElement('div');
    header.appendChild(headerContainer);

    headerButtonsNames.forEach(function (name) {
        const btn = document.createElement('button');
        btn.textContent = name;
        btn.addEventListener('click', function () {
            onMenuClick(name);
        });
        headerContainer.appendChild(btn);
    });

    const leftPanel = document.createElement('div');
    leftPanel.id = 'leftPanel';
    leftPanel.className = 'panel';

    const contentPanel = document.createElement('div');
    contentPanel.id = 'content';
    contentPanel.className = 'panel';

    const rightPanel = document.createElement('div');
    rightPanel.id = 'rightPanel';
    rightPanel.className = 'panel';

    mainSection.appendChild(leftPanel);
    mainSection.appendChild(contentPanel);
    mainSection.appendChild(rightPanel);

    leftPanel.appendChild(createLoader());
    contentPanel.appendChild(createLoader());
    rightPanel.appendChild(createLoader());

    const currentUsersDiv = document.createElement('div');
    currentUsersDiv.id = 'currentUsers';
    currentUsersDiv.textContent = 'Current users: 0';

    const newUsersDiv = document.createElement('div');
    newUsersDiv.id = 'newUsers';
    newUsersDiv.textContent = 'New users: -';

    footer.appendChild(currentUsersDiv);
    footer.appendChild(newUsersDiv);

    getNewUsers().then(function (newUsers) {
        const nicknames = newUsers.map(function (u) {
            return u.firstname;
        }).join(', ');
        newUsersDiv.textContent = 'New users: ' + nicknames;
    });

    setTimeout(function () {
        const contentLoader = contentPanel.querySelector('.loader-wrapper');
        if (contentLoader) {
            contentPanel.removeChild(contentLoader);
        }

        const title = document.createElement('h2');
        title.id = 'contentTitle';
        title.textContent = '';
        contentPanel.appendChild(title);

        const getUsersBtn = document.createElement('button');
        getUsersBtn.id = 'getUsersBtn';
        getUsersBtn.textContent = 'Get Users';
        contentPanel.appendChild(getUsersBtn);

        getUsersBtn.addEventListener('click', onGetUsersClick);
    }, 1000);

    setTimeout(function () {
        const leftLoader = leftPanel.querySelector('.loader-wrapper');
        if (leftLoader) {
            leftPanel.removeChild(leftLoader);
        }
    }, 1000);

    setTimeout(function () {
        const rightLoader = rightPanel.querySelector('.loader-wrapper');
        if (rightLoader) {
            rightPanel.removeChild(rightLoader);
        }

        const weatherBox = document.createElement('div');
        weatherBox.id = 'weatherBox';
        weatherBox.textContent = 'Loading weather...';
        rightPanel.appendChild(weatherBox);

        updateWeather();

        setInterval(updateWeather, 60000);
    }, 1000);
}

function createLoader() {
    const wrapper = document.createElement('div');
    wrapper.className = 'loader-wrapper';

    const loader = document.createElement('div');
    loader.className = 'loader';

    wrapper.appendChild(loader);
    return wrapper;
}

function setContentTitle(text) {
    const title = document.getElementById('contentTitle');
    if (title) {
        title.textContent = text;
    }
}

function onMenuClick(name) {
    setContentTitle(name);

    if (name === 'Gallery') {
        showGallery();
    }
}

function onGetUsersClick() {
    const btn = document.getElementById('getUsersBtn');
    const contentPanel = document.getElementById('content');

    btn.disabled = true;
    btn.textContent = 'Loading...';

    const oldTable = contentPanel.querySelector('table');
    if (oldTable) {
        contentPanel.removeChild(oldTable);
    }

    fetchUsers().then(function (users) {
        buildUsersTable(users);
        btn.disabled = false;
        btn.textContent = 'Get Users';

        updateFromTable();
    });
}

function buildUsersTable(users) {
    const contentPanel = document.getElementById('content');

    const table = document.createElement('table');
    table.id = 'usersTable';

    const thead = document.createElement('thead');
    const headRow = document.createElement('tr');

    const thLast = document.createElement('th');
    thLast.textContent = 'Lastname';

    const thFirst = document.createElement('th');
    thFirst.textContent = 'Firstname';

    const thScore = document.createElement('th');
    thScore.textContent = 'Score';

    headRow.appendChild(thLast);
    headRow.appendChild(thFirst);
    headRow.appendChild(thScore);
    thead.appendChild(headRow);
    table.appendChild(thead);

    const tbody = document.createElement('tbody');

    users.forEach(function (user) {
        const row = document.createElement('tr');

        const tdLast = document.createElement('td');
        tdLast.textContent = user.lastname;

        const tdFirst = document.createElement('td');
        tdFirst.textContent = user.firstname;

        const tdScore = document.createElement('td');
        tdScore.textContent = user.score;

        row.appendChild(tdLast);
        row.appendChild(tdFirst);
        row.appendChild(tdScore);

        tbody.appendChild(row);
    });

    table.appendChild(tbody);
    contentPanel.appendChild(table);
}

function updateFromTable() {
    const table = document.getElementById('usersTable');
    const currentUsersDiv = document.getElementById('currentUsers');

    if (!table || !currentUsersDiv) return;

    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.rows);

    const count = rows.length;

    currentUsersDiv.textContent = 'Current users: ' + count;
}

function showGallery() {
    const contentPanel = document.getElementById('content');

    let galleryDiv = document.getElementById('galleryContainer');
    if (galleryDiv) {
        contentPanel.removeChild(galleryDiv);
    }

    galleryDiv = document.createElement('div');
    galleryDiv.id = 'galleryContainer';
    galleryDiv.textContent = 'Loading gallery...';
    contentPanel.appendChild(galleryDiv);

    fetch('/api/gallery')
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            galleryDiv.textContent = '';

            data.images.forEach(function (imgSrc) {
                const img = document.createElement('img');
                img.src = imgSrc;
                img.className = 'gallery-image';
                galleryDiv.appendChild(img);
            });
        });
}

function updateWeather() {
    fetch('/weather')
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            const weatherBox = document.getElementById('weatherBox');
            if (weatherBox) {
                weatherBox.textContent = 'City: ' + data.city +
                    ', temperature: ' + data.temperature + ' °C';
            }
        });
}