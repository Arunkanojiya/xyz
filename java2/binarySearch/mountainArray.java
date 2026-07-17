public class mountainArray {
    public static void main(String[] args) {
        int[] arr = { 0, 1,2,4,3, 0 };
        System.out.println(peakIndexInMountainArray(arr));
    }

    static int peakIndexInMountainArray(int[] arr) {
        int start = 0;
        int end = arr.length - 1;

        while (start < end) {
            int mid = start + (end - start) / 2;
            if (arr[mid] > arr[mid + 1]) {
                // then you are in descresing part of array
                // this may be the ans, but look at left
                end = mid;
            } else {
                // you are in asc part on array
                start = mid + 1;
            }
        }
        // in the end, start == end and pointing to the largest number because of the 2
        // check above

        return start;

    }
}
