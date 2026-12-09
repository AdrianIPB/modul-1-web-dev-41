/* 
Definition: A built-in packet of Javascript that's integrated to be more strict and secure.
Strength: easy to find error due to being static.

every typescript file must be made in two separated folders: local and global. 

*/

function findLargeNum(...arr: number[]): number {
  return Math.max(...arr);
}

console.log(findLargeNum(10, 2, 55, 3, 8, 23)); // use node <filename>.ts to execute.

const arr2: number[] = [5, 2, 9, 7, 1];
