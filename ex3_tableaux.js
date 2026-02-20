let notes = [12, 9, 6, 13, 2];

let sum = notes.reduce((acc, note) => acc + note, 0);

let average = sum / notes.length;

let maxGrade = Math.max(...notes);

let countAboveTen = notes.filter(note => note >= 10).length;

console.log("Moyenne:", average);
console.log("Meilleure note:", maxGrade);
console.log("Nombre de notes >= 10:", countAboveTen);
