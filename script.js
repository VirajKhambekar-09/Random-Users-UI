const usersContainer = document.getElementById("users-container");

async function fetchUsers() {

  try {

    const response = await fetch(
      "https://api.freeapi.app/api/v1/public/randomusers"
    );

    const result = await response.json();

    const users = result.data.data;

    displayUsers(users);

  } catch (error) {

    usersContainer.innerHTML = `
      <h2 style="color:red; text-align:center;">
        Failed to load users
      </h2>
    `;

    console.log(error);
  }
}

function displayUsers(users) {

  usersContainer.innerHTML = "";

  users.forEach(user => {

    const card = document.createElement("div");

    card.classList.add("user-card");

    card.innerHTML = `
      <img
        src="${user.picture.large}"
        class="user-image"
      >

      <h2 class="user-name">
        ${user.name.first} ${user.name.last}
      </h2>

      <p class="info">
        <span class="label">EMAIL:</span><br>
        ${user.email}
      </p>

      <p class="info">
        <span class="label">PHONE:</span><br>
        ${user.phone}
      </p>

      <p class="info">
        <span class="label">LOCATION:</span><br>
        ${user.location.city}, ${user.location.country}
      </p>
    `;

    usersContainer.appendChild(card);
  });
}

fetchUsers();