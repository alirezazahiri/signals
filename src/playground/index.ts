import { effect, signal } from "@/lib";

const a = signal<number>(10);
const b = signal<string>("Alireza");

effect(() => {
  console.log("effect#1", a());
});

effect(() => {
  console.log("effect#2", b());
});

effect(() => {
  console.log("effect#3", {a: a(), b: b()});
});

a.set(11);
a.update((prev) => prev + 1);

b.update((prev) => prev + " Zahiri");

setInterval(() => {
  a.set(a() + 1)
}, 1000)

setInterval(() => {
  a.update(prev => prev+2)
}, 500)