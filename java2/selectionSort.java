
import java.util.Arrays;

public class selectionSort {
    public static void main(String[] args) {
        // int[] arr = { 5, 3, 8, 4, 2 };

        // System.out.println("Before sorting:" + Arrays.toString(arr));
        // sort(arr);
        // System.out.println(Arrays.toString(arr));

        int[] arr = { 7, 2, 9, 1, 5 };
        System.out.println("Max: " + max(arr)); // 9
        System.out.println("Min: " + min(arr)); // 1

    }

    public static void sort(int[] arr) {
        // int n = arr.length;
        for (int i = 0; i < arr.length - 1; i++) {
            int minIndex = i;
            for (int j = i + 1; j < arr.length; j++) {
                if (arr[j] < arr[minIndex]) {
                    minIndex = j;
                }
            }
            int temp = arr[minIndex];
            arr[minIndex] = arr[i];
            arr[i] = temp;
        }
    }

    public static int max(int[] arr) {
        int maxValue = arr[0];
        for (int i = 1; i < arr.length; i++) {
            if (arr[i] > maxValue) {
                maxValue = arr[i];
            }
        }
        return maxValue;
    }

    public static int min(int[] arr) {
        int minIndex = arr[0];
        for (int i = 1; i < arr.length; i++) {
            if (arr[i] < minIndex) {
                minIndex = arr[i];
            }
        }
        return minIndex;
    }

}