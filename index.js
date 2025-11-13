import express from 'express';
const app = express();
const PORT = 8000;

const users = {
  1: { name: 'Alice', age: 30 },
  2: { name: 'Bob', age: 25 },
  3: { name: 'Charlie', age: 35 },
};

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.get('/user/:id', (req, res) => {
  const userId = req.params.id;
    if (!users[userId]) {
        return res.status(404).send('User not found');
    }
  res.send(`User ID: ${userId}\nUser Info: ${JSON.stringify(users[userId])}`);
});

app.put('/user/:id', (req, res) => {
  const userId = req.params.id;
  const {name, age} = req.body;
  console.log(`Updating user ${userId} with data: ${name}, ${age}`);
    if (!users[userId]) {
        return res.status(404).send('User not found');
    }
  // For demonstration, we'll just update the name to 'Updated Name'
  users[userId].name = name || users[userId].name;
    users[userId].age = age || users[userId].age;
  res.send(`User ID: ${userId} updated.\nNew Info: ${JSON.stringify(users[userId])}`);
});

app.post('/user', (req, res) => {
  const newUserId = Object.keys(users).length + 1;

  // Setting a default name for the user; in a real app, you'd get this from req.body and parse it
  // If body doesn't contain expected data, we throw an error but here we keep it simple and assign a default name
  const name = req.body.name || 'New User';
  const age = req.body.age || 20;
  users[newUserId] = { name: name, age: age };
  res.send(`New user created with ID: ${newUserId}\nUser Info: ${JSON.stringify(users[newUserId])}`);
});

app.delete('user/:id', (req, res) => {
  const userId = req.params.id;
    if (!users[userId]) {
        return res.status(404).send('User not found');
    }
  delete users[userId];
  res.send(`User ID: ${userId} deleted.`);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});