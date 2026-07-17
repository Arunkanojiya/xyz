import java.util.Arrays;

public class search {
    public static void main(String[] args) {
        int[] arr = {
                1, 5, 8, 7, 9
        };
        int target = 8;
        int result = search(arr, target);
        boolean result2 = search2(arr, target);

        System.out.println(result);
        System.out.println(result2);

    }

    static int search(int[] arr, int target) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) {
                return i;

            }
        }
        return -1;
    }

    static boolean search2(int[] arr, int target) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) {
                return true;

            }
        }
        return false;
    }
}
