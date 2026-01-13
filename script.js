// Original Array
var arr = [10, 25, 30, -5, 50, 60, 15];

// 1. Print All Elements
for (var i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}

// 2. Print Array in Reverse Order
for (var i = arr.length - 1; i >= 0; i--) {
  console.log(arr[i]);
}

// 3. Find Sum of Array Numbers
var sum = 0;
for (var i = 0; i < arr.length; i++) {
  sum = sum + arr[i];
}
console.log("Sum:", sum);

// 4. Count Total Elements
var count = 0;
for (var i = 0; i < arr.length; i++) {
  count++;
}
console.log("Total Elements:", count);

// 5. Find the Largest Number
var largest = arr[0];
for (var i = 1; i < arr.length; i++) {
  if (arr[i] > largest) {
    largest = arr[i];
  }
}
console.log("Largest Number:", largest);

// 6. Find the Smallest Number
var smallest = arr[0];
for (var i = 1; i < arr.length; i++) {
  if (arr[i] < smallest) {
    smallest = arr[i];
  }
}
console.log("Smallest Number:", smallest);

// 7. Count Even Numbers
var evenCount = 0;
for (var i = 0; i < arr.length; i++) {
  if (arr[i] % 2 === 0) {
    evenCount++;
  }
}
console.log("Even Numbers Count:", evenCount);

// 8. Print Only Odd Numbers
for (var i = 0; i < arr.length; i++) {
  if (arr[i] % 2 !== 0) {
    console.log("Odd:", arr[i]);
  }
}

// 9. Multiply Each Value by 2
var doubleArr = [];
for (var i = 0; i < arr.length; i++) {
  doubleArr[i] = arr[i] * 2;
}
console.log("Multiplied by 2:", doubleArr);

// 10. Search a Value (30)
var found = false;
for (var i = 0; i < arr.length; i++) {
  if (arr[i] === 30) {
    found = true;
  }
}
console.log("30 Exists:", found);

// 11. Count Pass and Fail Students
var marks = [45, 60, 72, 30, 90, 50];
var pass = 0;
var fail = 0;

for (var i = 0; i < marks.length; i++) {
  if (marks[i] >= 50) {
    pass++;
  } else {
    fail++;
  }
}
console.log("Pass:", pass);
console.log("Fail:", fail);

// 12. Print Index with Value
for (var i = 0; i < arr.length; i++) {
  console.log("Index:", i, "Value:", arr[i]);
}

// 13. Calculate Average
var total = 0;
for (var i = 0; i < arr.length; i++) {
  total = total + arr[i];
}
var average = total / arr.length;
console.log("Average:", average);

// 14. Print Positive Numbers
for (var i = 0; i < arr.length; i++) {
  if (arr[i] > 0) {
    console.log("Positive:", arr[i]);
  }
}

// 15. Copy an Array
var copyArr = [];
for (var i = 0; i < arr.length; i++) {
  copyArr[i] = arr[i];
}
console.log("Copied Array:", copyArr);
