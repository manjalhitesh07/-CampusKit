
// Welcome message
console.log("Welcome to CampusKit!");

// Connect CampusKit to Supabase

const supabaseUrl = "https://mlskebweetcvsoszihlv.supabase.co";

const supabaseKey = "sb_publishable_gfXHN1iJIkHhYClIk7WU9g_RGPRAeNJ";

// Create Supabase connection
const supabaseClient = window.supabase.createClient(
    supabaseUrl,
    supabaseKey
);

console.log("CampusKit connected to Supabase!");


// Display today's date
const todayElement = document.getElementById("today");

if (todayElement) {
    const today = new Date();

    todayElement.textContent = today.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

// Get all assignment checkboxes
const checkboxes = document.querySelectorAll(".task input[type='checkbox']");

// Find the pending assignments counter
const pendingCount = document.querySelector(
    ".stats .stat-card:nth-child(2) h2"
);

// Update pending assignments
function updateAssignments() {

    let pending = 0;

    checkboxes.forEach(function(checkbox) {

        if (!checkbox.checked) {
            pending++;
        }

        const taskText = checkbox.nextElementSibling;

        taskText.style.textDecoration = checkbox.checked
            ? "line-through"
            : "none";
    });

    pendingCount.textContent = String(pending).padStart(2, "0");
}

// Listen for checkbox changes
checkboxes.forEach(function(checkbox) {
    checkbox.addEventListener("change", updateAssignments);
});

// Run once when website loads
updateAssignments();
