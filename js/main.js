let siteName = document.getElementById("siteName");
let siteUrl = document.getElementById("siteUrl");
let siteCategory = document.getElementById("siteCategory");
let siteDesc = document.getElementById("siteDesc");
let submitBtn = document.getElementById("submitBtn");
let tableBody = document.getElementById("tableBody");

let bookmarks = [];
let editIndex = null;

// تحميل البيانات من localStorage
if (localStorage.getItem("bookmarks")) {
    bookmarks = JSON.parse(localStorage.getItem("bookmarks"));
    displayBookmarks();
}

// عند الضغط على زر الإضافة أو التعديل
submitBtn.onclick = function() {
    let bookmark = {
        name: siteName.value.trim(),
        url: siteUrl.value.trim(),
        category: siteCategory.value.trim(),
        desc: siteDesc.value.trim()
    };

    if (!bookmark.name || !bookmark.url || !bookmark.category || !bookmark.desc) {
        alert("⚠ Please fill all fields!");
        return;
    }

    if (!isValidUrl(bookmark.url)) {
        alert("❌ Invalid URL! Please start with http or https");
        return;
    }

    if (editIndex === null) {
        bookmarks.push(bookmark);
    } else {
        bookmarks[editIndex] = bookmark;
        editIndex = null;
        submitBtn.innerHTML = '<i class="fa-solid fa-plus"></i> Add Bookmark';
    }

    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
    clearForm();
    displayBookmarks();
};

// عرض العلامات
function displayBookmarks() {
    let html = "";
    for (let i = 0; i < bookmarks.length; i++) {
        html += `
        <tr>
            <td>${i + 1}</td>
            <td>${bookmarks[i].name}</td>
            <td>${bookmarks[i].category}</td>
            <td>${bookmarks[i].desc}</td>
            <td><a href="${bookmarks[i].url}" target="_blank"><button class="visit">Visit</button></a></td>
            <td><button class="edit" onclick="editBookmark(${i})">Edit</button></td>
            <td><button class="delete" onclick="deleteBookmark(${i})">Delete</button></td>
        </tr>
        `;
    }
    tableBody.innerHTML = html;
}

// حذف
function deleteBookmark(index) {
    bookmarks.splice(index, 1);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
    displayBookmarks();
}

// تعديل
function editBookmark(index) {
    let b = bookmarks[index];
    siteName.value = b.name;
    siteUrl.value = b.url;
    siteCategory.value = b.category;
    siteDesc.value = b.desc;
    submitBtn.innerHTML = '<i class="fa-solid fa-pen"></i> Update Bookmark';
    editIndex = index;
}

// مسح البيانات
function clearForm() {
    siteName.value = "";
    siteUrl.value = "";
    siteCategory.value = "";
    siteDesc.value = "";
}

// تحقق من الرابط
function isValidUrl(str) {
    let pattern = /^(https?:\/\/)/i;
    return pattern.test(str);
}