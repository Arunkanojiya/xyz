
import java.util.Scanner;

public class createArray {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter row for the array:");
        int row = sc.nextInt();
        System.out.println("Enter column for the array:");
        int col = sc.nextInt();

        int[][] arr = new int[row][col];

        System.out.println("Enter Elements");

        // input the elements
        for (int i = 0; i < row; i++) {
            for (int j = 0; j < col; j++) {
                arr[i][j] = sc.nextInt();
            }
        }

        // displaying the array element
        System.out.println("Array is:");
        for (int i = 0; i < row; i++) {
            for (int j = 0; j < col; j++) {
                System.out.print(arr[i][j] + " ");
            }
        System.out.println();

        }

    }
}
