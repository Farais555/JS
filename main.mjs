import { index, store, destroy } from "./controller.mjs";

const main = () => {
  index();

  store({
    nama: "Kiki",
    umur: "29",
    alamat: "Jl. ChinaIndo",
  });
  store({
    nama: "Leo",
    umur: "18",
    alamat: "Jl. Eropa",
  });

  index();

  destroy();

  index();
};

main();
