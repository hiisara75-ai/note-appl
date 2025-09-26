const addnelform = document.querySelector(".form");
const showFormBtn = document.querySelector("#shouformbtn");
const overlay = document.querySelector(".overlay");
const addNoteBtn = document.querySelector("#addNoteBtn");
const textarea = document.querySelector("textarea");
const notesContainer = document.querySelector(".notes-container");
const searchInput = document.querySelector(".search_input");
const compteurTotal = document.querySelector(".btn-gray span:first-child");
const compteurDone = document.querySelector(".btn-green span:first-child");
const compteurPending = document.querySelector(".btn-yellow span:first-child");



const data = [];
const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
data.push(...savedNotes); // On remplit le tableau "data"

showFormBtn.addEventListener("click", () => {
  overlay.classList.add("showOverlay"); 
  addnelform.style.bottom = "0%";
  document.body.style.overflow = "hidden"; 
});


function hideForm() {
  overlay.classList.remove("showOverlay");
  addnelform.style.bottom = "-100%";
  document.body.style.overflow = "auto"; 
}

overlay.addEventListener("click", hideForm);


function addNote(text) {
  if (!text.trim()) return false;
  const newNote = {
    text: text,
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  data.push(newNote);
  enregistrerDansLocalStorage();
  return true;
}

addNoteBtn.addEventListener("click", function(event) {
  event.preventDefault();

  const text = textarea.value;
  const result = addNote(text);
  if (result) {
    afficherNotes(data);
    mettreAJourCompteurs();
    hideForm();
    textarea.value = "";
  }
});

function afficherNotes(notes) {
  notesContainer.innerHTML = "";

  notes.forEach(function(note, index) {
    const noteDiv = document.createElement("div");
    noteDiv.className = "note " + (note.status === "pending" ? "note-pending" : "note-done");

    const textP = document.createElement("p");
    textP.textContent = note.text;

    const toggleBtn = document.createElement("button");
    toggleBtn.addEventListener("click", function() {
  if (data[index].status === "pending") {
    data[index].status = "done";
    enregistrerDansLocalStorage();
    afficherNotes(data);
    mettreAJourCompteurs();
  }
});


    const dateSpan = document.createElement("span");
    dateSpan.textContent = formatDate(note.createdAt);

    noteDiv.append(textP);
    noteDiv.append(toggleBtn);
    noteDiv.append(dateSpan);

    notesContainer.append(noteDiv);
  });
}

function formatDate(isoDate) {
  const date = new Date(isoDate);
  return date.toLocaleString();
}


function mettreAJourCompteurs() {
  const total = data.length;
  const done = data.filter(function(note) {
    return note.status === "done";
  }).length;
  const pending = data.filter(function(note) {
    return note.status === "pending";
  }).length;

  compteurTotal.textContent = total;
  compteurDone.textContent = done;
  compteurPending.textContent = pending;
}


searchInput.addEventListener("input", function() {
  const searchText = searchInput.value.toLowerCase();

  const filteredNotes = data.filter(function(note) {
    return note.text.toLowerCase().includes(searchText);
  });

  afficherNotes(filteredNotes);
});
function enregistrerDansLocalStorage() {
  localStorage.setItem("notes", JSON.stringify(data));
}


afficherNotes(data);
mettreAJourCompteurs();
