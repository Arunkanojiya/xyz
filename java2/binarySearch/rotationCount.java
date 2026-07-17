public class rotationCount {
    public static void main(String[] args) {
        // int[] arr = {4,5,6,7,9,0,1,2};
        int [] arr = {1,2,3,4,5,6,7};
        System.out.println(countRotaions(arr));
    }

    static int countRotaions(int[] arr){
        int pivot = findPivot(arr);
        return pivot + 1;
    }

    //use this with non duplicates

    static int findPivot(int[] arr){
        int start = 0;
        int end = arr.length - 1;
        while(start <= end){
            int mid = start + (end - start)/2;
            //4 case over here

            //case-1
            if(mid < end && arr[mid] > arr[mid + 1]){
                return mid;
            }
            //case-2
            if(mid > start && arr[mid] < arr[mid - 1]){
                return mid - 1;
            }

            //case-3
            if( arr[mid] <= arr[start]){
                  end = mid -1;
            }else{
                 start = mid + 1;
            }

        }
        return -1;
    }

    //use this with duplicates
    static int findPivotInDuplicate(int[] arr) {
        int start = 0;
        int end = arr.length - 1;
        while (start <= end) {
            int mid = start + (end - start) / 2;
            // 4 case over here

            // case-1
            if (mid < end && arr[mid] > arr[mid + 1]) {
                return mid;
            }
            // case-2
            if (mid > start && arr[mid] < arr[mid - 1]) {
                return mid - 1;
            }

            // if element at middle,start,end are equal then just skip the duplicate

            if (arr[mid] == arr[start] && arr[mid] == arr[end]) {

                // skip the duplicates
                // Note: but what if these at start and end were the pivot?

                // check the pivot.
                if (arr[start] > arr[start + 1]) {
                    return start;
                }
                start++;

                // check whether end is pivot

                if (arr[end] < arr[end - 1]) {
                    return end - 1;
                }
                end--;
            }
            //left side is sorted, so pivot should be in right
            else if(arr[start] < arr[mid] ||( arr[start] == arr[mid] && arr[mid] > arr[end])){
                start = mid + 1;
            }else{
                end = mid - 1;
            }
        }   
        return -1;
    }
}
