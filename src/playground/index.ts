import { effect, signal } from "@/lib";

const a = signal<number>(10);
const b = signal<string>("Alireza");

effect(() => {
  console.log("effect#1", a().get());
});

effect(() => {
  console.log("effect#2", b().get());
});

effect(() => {
  console.log("effect#3", {a: a().get(), b: b().get()});
});

a().set(11);
a().update((prev) => prev + 1);

b().update((prev) => prev + " Zahiri");

setInterval(() => {
  a().set(a().get() + 1)
}, 1000)

setInterval(() => {
  a().update(prev => prev+2)
}, 500)