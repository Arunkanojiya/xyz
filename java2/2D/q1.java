// some of diagnal matrix
import java.util.Scanner;
public class q1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
    System.out.println("Enter row for the array:");
        int row = sc.nextInt();
        System.out.println("Enter column for the array:");
        int col = sc.nextInt();

        int[][] arr = new int[row][col];

        //taking the input
        System.out.println("taking the inputs");
        for(int i = 0 ; i < row ; i++){
            for(int j = 0 ; j < col ; j++){
                arr[i][j] = sc.nextInt();
            }
        }

        //printing 
        System.out.println("Matrix");
        for(int i = 0 ; i<row;i++){
            for(int j = 0 ; j <  col; j++){
                System.out.print(arr[i][j] + " ");
            }
            System.out.println();
        }

        //sum of diagnal
        int sumL = 0, sumR=0;
        for(int i = 0 ; i < row; i++){
            for(int j=0;j<col;j++){
                if(i==j){
                    //sumL = sumL + arr[i][j];
                    sumL += arr[i][j];
                }
                if(i+j == row-1){
                    sumR += arr[i][j];
                }
            }
        }
        
        System.out.println("Sum of left diagonal elements: " + sumL);
        System.out.println("Sum of right diagonal elements: " + sumR);

    }
}
