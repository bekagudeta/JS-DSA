/*
const set = new Set();

set.add(1);
set.add(2);
set.add(3);
set.add(2);

console.log("Set: ", set);
console.log("set has 2",set.has(2));
set.delete(1);
console.log("Set: ", set);
console.log("set has 2",set.has(2));

for (let value of set){
    console.log(value);
}
set.clear();
console.log("After clearing the set: ", set);
*/

class MySet {
  constructor() {
    this.collection = [];
  }

  // Check if element exists
  has(element) {
    return this.collection.includes(element);
  }

  // Add element if it doesn’t exist
  add(element) {
    if (!this.has(element)) {
      this.collection.push(element);
      return true;
    }
    return false;
  }

  // Remove element
  delete(element) {
    if (this.has(element)) {
      const index = this.collection.indexOf(element);
      this.collection.splice(index, 1);
      return true;
    }
    return false;
  }

  // Return all values
  values() {
    return this.collection;
  }

  // Return size
  size() {
    return this.collection.length;
  }

  // Clear all elements
  clear() {
    this.collection = [];
  }

  // Union of two sets
  union(otherSet) {
    const unionSet = new MySet();
    this.collection.forEach((e) => unionSet.add(e));
    otherSet.values().forEach((e) => unionSet.add(e));
    return unionSet;
  }

  // Intersection of two sets
  intersection(otherSet) {
    const intersectionSet = new MySet();
    this.collection.forEach((e) => {
      if (otherSet.has(e)) {
        intersectionSet.add(e);
      }
    });
    return intersectionSet;
  }

  // Difference of two sets
  difference(otherSet) {
    const differenceSet = new MySet();
    this.collection.forEach((e) => {
      if (!otherSet.has(e)) {
        differenceSet.add(e);
      }
    });
    return differenceSet;
  }

  // Check subset
  isSubsetOf(otherSet) {
    return this.collection.every((e) => otherSet.has(e));
  }
}

// Example usage:
const setA = new MySet();
setA.add(1);
setA.add(2);
setA.add(3);

const setB = new MySet();
setB.add(2);
setB.add(3);
setB.add(4);

console.log("Set A:", setA.values()); // [1, 2, 3]
console.log("Set B:", setB.values()); // [2, 3, 4]

console.log("Union:", setA.union(setB).values()); // [1, 2, 3, 4]
console.log("Intersection:", setA.intersection(setB).values()); // [2, 3]
console.log("Difference (A-B):", setA.difference(setB).values()); // [1]
console.log("Is B subset of A?", setB.isSubsetOf(setA)); // false
