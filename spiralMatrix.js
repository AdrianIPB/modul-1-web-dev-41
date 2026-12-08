//Analyzing how it works.

function spiralMatrix(col, row){
    const matrix = Array.from({length: row}, () => Array(col).fill(0));

    let num = 1;
    let top = 0;
    let bottom = row - 1;
    let left = 0
    let right = col - 1;

    while (top <= bottom && left <= right){
        for(let column = left; column <= right; column++){
            matrix[top][column] = num++;
        }
        top++;

        for(let rowBaris = top; rowBaris <= bottom; rowBaris++){
            matrix[rowBaris][right] = num++;
        }
        right--;

        if(top <= bottom){
            for(let column = right; column >= left; column--){
                matrix[bottom][column] = num++;
            }
            bottom--;
        }

        if(left <= right){
            for(let rowBaris = bottom; rowBaris >= top; rowBaris--){
                matrix[rowBaris][left] = num++;
            }
            left++;
        }
    }

    for(let index = 0; index < row; index++){
        console.log(matrix[index].join(" "));
        
    }
    return matrix;
}

spiralMatrix(3, 3);