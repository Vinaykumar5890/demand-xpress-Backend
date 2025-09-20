Perfect 👍 Since you now have a **Contacts CRUD API** (with add, get, update, delete), let’s write a clean `README.md` for your project.

---

# 📒 Contacts API (Express + MongoDB)

This project provides a simple **REST API** for managing contacts.
It supports **JWT authentication**, input validation, and full **CRUD operations**.

---

## 🚀 Features

* **Add new contact** (with unique mobile number validation)
* **Get all contacts by userId**
* **Edit/Update contact** (validates 10-digit mobile)
* **Delete contact**
* **JWT-based authentication middleware**

---

## 📂 Project Structure

```
project-root/
│── models/
│   └── Contacted.js # Contact schema (Mongoose model)
|   └── Usered.js 
│── middlewares/
│   └── auth.js             # JWT auth middleware
│── routes/
│   └── contact.js          # Contact routes (CRUD)
|   └── auth.js
│── server.js               # Express app entry point
│── package.json
│── README.md
```

---

## 🛠️ Tech Stack

* **Node.js** + **Express.js**
* **MongoDB** with **Mongoose**
* **JWT Authentication**
* **bcrypt** for password hashing (if auth module is included)

---

## ⚙️ Installation & Setup

1. Clone the repository:

   ```bash
   git clone <your-repo-url>
   cd project-root
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create `.env` file:

   ```env
   MONGO_URI=mongodb://localhost:27017/contactsDB
   JWT_SECRET=yourSecretKey
   PORT=5000
   ```

4. Start the server:

   ```bash
   npm start
   ```

   The API will run at: **[http://localhost:5000](http://localhost:5000)**

---

## 📌 API Endpoints

### 🔐 Auth

> All routes are **protected** using `auth` middleware (JWT).
> Pass the token in headers:

```json
Authorization: Bearer <your-token>
```

---

### ➕ Add New Contact

**POST** `/contact/add`

```json
{
  "name": "Vinay Yadav",
  "email": "vinay@gmail.com",
  "mobile": "9030664422",
  "address": "Thimmaiguda",
  "userId": "68ce82ab2206062d9817b489"
}
```

✅ Returns:

```json
{
  "msg": "New contact added",
  "newContact": { ... }
}
```

---

### 📖 Get All Contacts by User

**GET** `/contact/:userId`
✅ Example:

```
/contact/68ce82ab2206062d9817b489
```

✅ Returns:

```json
{
  "msg": [
    {
      "_id": "68ce83cd2206062d9817b490",
      "userId": "68ce82ab2206062d9817b489",
      "name": "Vinay Yadav",
      "email": "vinay@gmail.com",
      "mobile": "9030664422",
      "address": "Thimmaiguda"
    }
  ]
}
```

---

### ✏️ Edit Contact

**PUT** `/contact/edit/:id`

```json
{
  "name": "Vinay Kumar",
  "mobile": "9876543210"
}
```

✅ Returns:

```json
{
  "msg": "Contact updated successfully",
  "contact": { ... }
}
```

---

### ❌ Delete Contact

**DELETE** `/contact/delete/:id`
✅ Returns:

```json
{
  "msg": "Contact deleted successfully"
}
```

---

## 📜 License

This project is licensed under the **MIT License**.

---

👉 Do you want me to also add a **Usage Example with Postman / cURL requests** inside the README so that anyone can test APIs quickly?
