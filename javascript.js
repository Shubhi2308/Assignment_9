const API_URL = "http://localhost:3000/users";

// Load Existing Data into Table
async function loadData() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    const tbody = document.querySelector("#userTable tbody");
    tbody.innerHTML = "";

    data.forEach(item => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${item.userId}</td>
        <td>${item.id}</td>
        <td>${item.title}</td>
        <td>${item.body}</td>
        <td><button class="btn btn-danger btn-sm delete-btn">Delete</button></td>
      `;

      row.querySelector(".delete-btn").addEventListener("click", () =>
         deleteRecord(item.id));
      tbody.appendChild(row);
    });
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

//Add Button Functionality

const addBtn = document.getElementById("addBtn");
const addForm = document.getElementById("addForm");
const cancelBtn = document.getElementById("cancelBtn");

addBtn.addEventListener("click", () => {
  addForm.classList.toggle("d-none");
});

cancelBtn.addEventListener("click", () => {
    addForm.reset();
    addForm.classList.add("d-none");
  });


addForm.addEventListener("submit",async (e)=>{
    e.preventDefault();

    const userId = document.getElementById("userId").value;
    const id = document.getElementById("id").value;
    const title = document.getElementById("title").value;
    const body = document.getElementById("body").value;

    try{
        const response = await fetch(API_URL);
        const data = await response.json();
        const exists = data.some(item => item.id ==id);

        if (exists) {
            alert("ID already exists. Please use a unique ID.");
            return;
          }

          await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userId, id, title, body })
          });
          alert("✅ Record added successfully!");
          addForm.reset();
          addForm.classList.add("d-none");

          loadData();
    }catch (error) {
        console.error("Error adding record:", error);
    }
})

//Delete Button Functionality
async function deleteRecord(id) {
    if (!confirm("Are you sure you want to delete this record?")) return;
  
    try {
      await fetch(`${API_URL}/${id}`, { 
        method: "DELETE" 
    });
      loadData();
    } catch (error) {
      console.error("Error deleting record:", error);
    }
  }
  loadData();

