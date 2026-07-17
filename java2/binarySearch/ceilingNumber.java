// for  ceiling 

public class ceilingNumber {
    public static void main(String[] args) {
        // int[] arr = { -45, -18, 1,2,4, 5,7, 9, 10, 22 };
        // int[] arr = { 80, 70, 60, 50, 40, 30, 20, 10 };
        int[] arr = {1,2,5,6,8,9,12,14};
        int target = 13;
        int result = ceiling(arr, target);
        System.out.println(result);
    }

    static int ceiling(int[] arr, int target) {
        int start = 0;
        int end = arr.length - 1;
        boolean isAsc = arr[start] < arr[end];

        while (start <= end) {
            int mid = start + (end - start) / 2;

            if (arr[mid] == target) {
                return mid;
            }

            if (isAsc) {
                if (target < arr[mid]) {
                    end = mid - 1;
                } else {
                    start = mid + 1;
                }
            } else {
                if (target > arr[mid]) {
                    end = mid - 1;
                } else {
                    start = mid + 1;
                }
 
            }
        }
    
        return start;
    }
}
