//Export Named

export function Greeting() {
  console.log("Hello");
}

//Export Default [Can have the name changed in the import, CANNOT be in the import brackets.]

export default function Profile() {
  console.log("Profiler");
}

export const URL = "man@placeholder.com";

// export default function Namer(){
//     console.log('Namer');

// };
//CANNOT import more than one default exports in a single module.
