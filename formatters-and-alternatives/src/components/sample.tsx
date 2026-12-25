'use client';
export function Sample({label}:{label:string}) {
    const unused = "使わない変数";
    async function save() { await new Promise((resolve) => setTimeout(resolve, 10)); }
      function handleClick() { save(); }
    return <button type="button" onClick={handleClick} className="text-sm p-2 flex">
        <img src="/favicon.ico" alt="" />{label}</button>;
}
