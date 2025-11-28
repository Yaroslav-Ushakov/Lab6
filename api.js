function fetchUsers() {
    const url = '/api/users?sortBy=lastname&direction=asc';

    return fetch(url)
        .then(function (response) {
            return response.json();
        });
}

function getNewUsers() {
    return fetch('/api/users/new')
        .then(function (response) {
            return response.json();
        });
}