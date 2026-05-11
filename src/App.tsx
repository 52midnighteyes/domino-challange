import { useState } from "react";
type TDomino = [number, number];
type TDominoItem = {
  id: number;
  value: TDomino;
};

/* pakai AI untuk initial value agar casenya bisa lebih complete */
const initialValues: TDomino[] = [
  [6, 1], // normal
  [6, 1], // duplicate persis dari [6,1]
  [1, 6], // reverse duplicate dari [6,1]
  [4, 3], // normal
  [4, 3], // duplicate persis dari [4,3]
  [3, 4], // reverse duplicate dari [4,3]
  [1, 1], // double / equal pair
  [1, 1], // duplicate double
  [6, 6], // double besar
  [6, 6], // duplicate double besar
  [2, 5], // total 7
  [5, 2], // reverse duplicate dari [2,5]
  [3, 4], // total 7, reverse duplicate juga dari [4,3]
  [0, 6], // total 6
  [6, 0], // reverse duplicate dari [0,6]
  [1, 5], // total 6, beda kombinasi dari [0,6]
  [2, 4], // total 6, beda kombinasi lain
  [3, 3], // total 6, double
  [2, 2], // double lain
  [2, 2], // duplicate double lain
  [0, 0], // double nol
  [0, 1], // kecil
  [1, 0], // reverse duplicate dari [0,1]
  [5, 5], // double
  [4, 4], // double
  [3, 2], // normal
  [2, 3], // reverse duplicate dari [3,2]
  [5, 1], // reverse duplicate dari [1,5]
  [6, 2], // total 8
  [2, 6], // reverse duplicate dari [6,2]
];

const createDominoItems = (values: TDomino[]): TDominoItem[] =>
  values.map((value, index) => ({
    id: index,
    value,
  }));

const normalizeDomino = ([left, right]: TDomino): TDomino => [
  Math.min(left, right),
  Math.max(left, right),
];

const compareDominoAsc = (a: TDomino, b: TDomino) => {
  const totalA = a[0] + a[1];
  const totalB = b[0] + b[1];

  if (totalA !== totalB) return totalA - totalB;

  const [minA, maxA] = normalizeDomino(a);
  const [minB, maxB] = normalizeDomino(b);

  if (minA !== minB) return minA - minB;

  return maxA - maxB;
};

const compareDominoDesc = (a: TDomino, b: TDomino) => {
  const totalA = a[0] + a[1];
  const totalB = b[0] + b[1];

  if (totalA !== totalB) return totalB - totalA;

  const [minA, maxA] = normalizeDomino(a);
  const [minB, maxB] = normalizeDomino(b);

  if (minA !== minB) return minB - minA;

  return maxB - maxA;
};

export default function App() {
  const [dominoes, setDominoes] = useState<TDominoItem[]>(
    createDominoItems(initialValues),
  );
  const [numInput, setNumInput] = useState<string>("");

  const sortedAsc = () => {
    const sorted = [...dominoes].sort((a, b) =>
      compareDominoAsc(a.value, b.value),
    );

    setDominoes(sorted);
  };

  const sortedDesc = () => {
    const sorted = [...dominoes].sort((a, b) =>
      compareDominoDesc(a.value, b.value),
    );

    setDominoes(sorted);
  };

  const removeDuplicate = () => {
    const uniqueSet = new Set<string>();
    const uniqueArr: TDominoItem[] = [];

    for (const s of dominoes) {
      const [min, max] = normalizeDomino(s.value);
      const arrStr = `${min},${max}`;

      if (!uniqueSet.has(arrStr)) {
        uniqueSet.add(arrStr);
        uniqueArr.push(s);
      }
    }

    setDominoes(uniqueArr);
  };

  const flip = () => {
    const flipped = dominoes.map((domino) => ({
      ...domino,
      value: [domino.value[1], domino.value[0]] as TDomino,
    }));

    setDominoes(flipped);
  };

  const removeSum = (num: number) => {
    const newArr: TDominoItem[] = [];

    for (const d of dominoes) {
      if (d.value[0] + d.value[1] !== num) newArr.push(d);
    }

    setDominoes(newArr);
  };

  const doubleNumbers = dominoes.filter((domino) => {
    return domino.value[0] === domino.value[1];
  }).length;

  const handleRemoveByTotal = () => {
    const parsedValue = Number(numInput);

    if (numInput.trim() === "" || Number.isNaN(parsedValue)) return;

    removeSum(parsedValue);
  };

  return (
    <div className="min-w-screen px-22 flex-col flex gap-4">
      <h1 className="w-full flex justify-center font-bold">Dominoes</h1>

      <div className="border p-3 w-full bg-[#FAFAFA]">
        <p className="font-semibold">Source</p>
        <p>{JSON.stringify(initialValues)}</p>
      </div>

      <div className="border p-3 w-full bg-[#FAFAFA]">
        <p className="font-semibold">Double numbers</p>
        <p>{doubleNumbers}</p>
      </div>

      <div className="flex gap-3 flex-wrap">
        {dominoes.map((domino) => (
          <div
            key={domino.id}
            className=" border-2 p-2 justify-center bg-[#FAFAFA] items-center"
          >
            <div className="font-medium">
              <p>{domino.value[0]}</p>
              <p>-</p>
              <p>{domino.value[1]}</p>
            </div>
          </div>
        ))}
      </div>

      <div>
        <button
          className="border px-3 rounded-[5px] bg-[#467DC8] text-white"
          onClick={sortedAsc}
        >{`Sort (ASC)`}</button>
        <button
          className="border px-3 rounded-[5px] bg-[#467DC8] text-white"
          onClick={sortedDesc}
        >{`Sort (DESC)`}</button>
        <button
          className="border px-3 rounded-[5px] bg-[#467DC8] text-white"
          onClick={removeDuplicate}
        >
          Remove Dupes
        </button>
        <button
          className="border px-3 rounded-[5px] bg-[#467DC8] text-white"
          onClick={flip}
        >
          Flip{" "}
        </button>

        <button
          className="border px-3 rounded-[5px] bg-[#467DC8] text-white"
          onClick={() => {
            setDominoes(createDominoItems(initialValues));
            setNumInput("");
          }}
        >
          Reset
        </button>
      </div>

      <div>
        <input
          placeholder="input total number"
          className="border"
          type="number"
          value={numInput}
          onChange={(e) => {
            setNumInput(e.target.value);
          }}
        />
        <button
          className="border px-3 rounded-[5px] bg-[#467DC8] text-white"
          onClick={handleRemoveByTotal}
        >
          Remove
        </button>
      </div>
    </div>
  );
}
