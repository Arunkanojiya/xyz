// for  orderAgnostic

public class q2 {
    public static void main(String[] args) {
        // int[] arr = { -45, -18, 1,2,4, 5,7, 9, 10, 22 };
        int[] arr = { 80, 70, 60, 50, 40, 30, 20, 10 };
        int target = 70;
        int result = orderAgnostic(arr, target);
        System.out.println(result);
    }

    static int orderAgnostic(int[] arr, int target) {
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
        return -1;
    }
}
