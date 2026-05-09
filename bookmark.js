let body = document.getElementById("bookmarksGrid");

async function getbookmark() {
  try {
    const token = localStorage.getItem("token");

    let res = await fetch("http://linkvaultapi.runasp.net/api/bookmarks", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    let data = await res.json();

      let empty = document.getElementById("emptyBookmarks");

    body.innerHTML = "";

    if (data.length === 0) {
      empty.style.display = "block";
      return;
    }

    empty.style.display = "none";



    data.forEach(book => {
     body.innerHTML += `
<div class="col-md-6 col-lg-4">
  <div class="bookmark-card-new h-100">

    <div class="bookmark-top">
      <div class="bookmark-icon">
        <i class="bi bi-bookmark-star-fill"></i>
      </div>

      <div class="dropdown">
        <button class="menu-btn" data-bs-toggle="dropdown">
          <i class="bi bi-three-dots"></i>
        </button>

        <ul class="dropdown-menu border-0 shadow">
          <li>
            <button class="dropdown-item" onclick="editBookmark(${book.id})">
              <i class="bi bi-pencil me-2"></i>Edit
            </button>
          </li>

          <li>
            <button class="dropdown-item text-danger" onclick="deleteBookmark(${book.id})">
              <i class="bi bi-trash me-2"></i>Delete
            </button>
          </li>
        </ul>
      </div>
    </div>

    <span class="category-pill">
      ${book.categoryName || "Bookmark"}
    </span>

    <h4 class="bookmark-title mt-3">
      ${book.title}
    </h4>

    <p class="bookmark-url">
      ${book.url}
    </p>

    <a href="${book.url}" target="_blank" class="visit-btn">
      Open Link
      <i class="bi bi-arrow-up-right ms-2"></i>
    </a>

  </div>
</div>
`;
    });

  } catch (err) {
    console.log(err);
  }
}
getbookmark();

async function editBookmark(id) {
  try {
    const res = await fetch(`http://linkvaultapi.runasp.net/api/bookmarks/${id}`, {
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`
      }
    });

    const data = await res.json();

    document.getElementById("title").value = data.title;
    document.getElementById("url").value = data.url;
    document.getElementById("id").value = data.categoryId;
    document.getElementById("bookmarkId").value = id;

    const modal = new bootstrap.Modal(
      document.getElementById("bookmarkModal")
    );

    modal.show();

  } catch (err) {
    console.log(err);
  }
}


const bookmarkForm = document.getElementById("bookmarkForm");

if (bookmarkForm) {
  bookmarkForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const url = document.getElementById("url").value;
    const categoryId = document.getElementById("id").value;
    const id = document.getElementById("bookmarkId").value;

    let res;

    try {
      if (id) {
        res = await fetch(`http://linkvaultapi.runasp.net/api/bookmarks/${id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`
          },
          body: JSON.stringify({
            title: title,
            url: url,
            categoryId: +categoryId
          })
        });

      } else {
        res = await fetch("http://linkvaultapi.runasp.net/api/bookmarks", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`
          },
          body: JSON.stringify({
            title: title,
            url: url,
            categoryId: +categoryId
          })
        });
      }

      const data = await res.json();


      getbookmark();

      const modal = bootstrap.Modal.getInstance(
        document.getElementById("bookmarkModal")
      );

      if (modal) modal.hide();

      bookmarkForm.reset();
      document.getElementById("bookmarkId").value = "";

    } catch (err) {
      console.log(err);
    }
  });
}


async function deleteBookmark(id) {
  try {
    const res = await fetch(`http://linkvaultapi.runasp.net/api/bookmarks/${id}`, {
      method: "DELETE",
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`
      }
    });

    getbookmark();

  } catch (err) {
    console.log(err);
  }
}


///////////notes////////////////

function updateCounters(data) {
  const total = document.getElementById("totalNotes");
  const pinned = document.getElementById("pinnedNotes");

  if (!total || !pinned) return;

  total.innerHTML = data.length;
  pinned.innerHTML = data.filter(n => n.pinned).length;
}

let content = document.getElementById("notesGrid");

async function getNotes() {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch("http://linkvaultapi.runasp.net/api/notes", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await res.json();
    console.log(data)
    updateCounters(data);

    const empty = document.getElementById("emptyNotes");

    content.innerHTML = "";

    if (data.length === 0) {
      empty.style.display = "block";
      return;
    }

    empty.style.display = "none";

    data.forEach(note => {
      content.innerHTML += `
        <div class="col-md-6 col-lg-4">
          <div class="bookmark-card-new h-100 ${note.isPinned ? "border border-warning" : ""}">

            <div class="bookmark-top">
              <div class="bookmark-icon">
                <i class="bi bi-journal-text"></i>
              </div>

              <div class="dropdown">
                <button class="menu-btn" data-bs-toggle="dropdown">
                  <i class="bi bi-three-dots"></i>
                </button>

                <ul class="dropdown-menu border-0 shadow">
                  <li>
                    <button class="dropdown-item" onclick="editNote(${note.id})">
                      <i class="bi bi-pencil me-2"></i>Edit
                    </button>
                  </li>

                  <li>
                    <button class="dropdown-item" onclick="pinNote(${note.id})">
                      <i class="bi bi-pin-angle me-2"></i>Pin
                    </button>
                  </li>

                  <li>
                    <button class="dropdown-item text-danger" onclick="deleteNote(${note.id})">
                      <i class="bi bi-trash me-2"></i>Delete
                    </button>
                  </li>
                  <button onclick="bookmarknotes(${note.id})">
  View Notes
</button>
                </ul>
              </div>
            </div>

            <h4 class="bookmark-title mt-3">
              ${note.title}
            </h4>

            <p class="bookmark-url">
              ${note.content}
            </p>

          </div>
        </div>
      `;
    });

  } catch (err) {
    console.log(err);
  }
}

getNotes();

async function editNote(id) {
  try {
    const res = await fetch(`http://linkvaultapi.runasp.net/api/notes/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    });

    const data = await res.json();

    document.getElementById("noteTitle").value = data.title;
    document.getElementById("noteContent").value = data.content;
    document.getElementById("noteId").value = id;

    const modal = new bootstrap.Modal(
      document.getElementById("noteModal")
    );

    modal.show();

  } catch (err) {
    console.log(err);
  }
}
//add
const noteForm = document.getElementById("noteForm");

if (noteForm) {
  noteForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const title = document.getElementById("noteTitle").value;
    const content = document.getElementById("noteContent").value;
    const categoryId = document.getElementById("noteCategoryId").value;

    try {
      const res = await fetch("http://linkvaultapi.runasp.net/api/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({
          title,
          content,
          categoryId: Number(categoryId),
          bookmarkId: Number(bookmarkId)  ///lsa hkml hnaaaa 
        })
      });

      const data = await res.json();
      console.log(data);

      getNotes();

      const modal = bootstrap.Modal.getInstance(
        document.getElementById("noteModal")
      );

      if (modal) modal.hide();

      noteForm.reset();

    } catch (err) {
      console.log(err);
    }
  });
}
//delete
async function deleteNote(id) {
  try {
    await fetch(`http://linkvaultapi.runasp.net/api/notes/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    });

    getNotes();

  } catch (err) {
    console.log(err);
  }
}

//pin //ge hna moshkla f al patch
async function pinNote(id) {
  try {
    await fetch(`http://linkvaultapi.runasp.net/api/notes/${id}/pin`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    });

    getNotes();

  } catch (err) {
    console.log(err);
  }
}

async function bookmarknotes(bookmarkId) {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(
      `http://linkvaultapi.runasp.net/api/bookmarks/${bookmarkId}/notes`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const data = await res.json();

    console.log("bookmark notes:", data);

    const container = document.getElementById("bookmarkNotesContainer");

    if (!container) {
      console.log("Missing container in HTML");
      return;
    }

    container.innerHTML = "";

    if (!data || data.length === 0) {
      container.innerHTML = `
        <div class="text-center text-muted">
          No notes for this bookmark
        </div>
      `;
      return;
    }

    data.forEach(note => {
      container.innerHTML += `
        <div class="col-md-4">
          <div class="card shadow-sm border-0 rounded-4 p-3">

            <div class="d-flex justify-content-between align-items-center mb-2">
              <h6 class="fw-bold mb-0">${note.title}</h6>
              ${
                note.pinned
                  ? `<span class="badge bg-warning text-dark">Pinned</span>`
                  : ""
              }
            </div>

            <p class="text-muted mb-0">${note.content}</p>

          </div>
        </div>
      `;
    });

  } catch (err) {
    console.log(err);
  }
}