import users from "./data.mjs";
const index = () => {
  console.log("--- Daftar Data Users ---");
  users.map((user, i) => {
    console.log(
      `${i + 1}. Nama: ${user.nama}, Umur: ${user.umur}, Alamat: ${user.alamat}`
    );
  });
};

const store = (newUser) => {
  users.push(newUser);
  console.log(`\nBerhasil menambah data: ${newUser.nama}`);
};

const destroy = () => {
  const removed = users.pop();
  console.log(`\nBerhasil menghapus data: ${removed.nama}`);
};

export { index, store, destroy };
