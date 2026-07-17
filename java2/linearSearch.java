public class linearSearch {
    public static void main(String[] args) {
        int[] arr = { 1, 2, 3, 4, 5, 6 };
        int target = 7;
        int result = linearSearch(arr, target);
        System.out.println(result);
    }

    static int linearSearch(int[] arr, int target) {

        // checking the length of arr
        if (arr.length == 0) {
            return -1;
        }
        //using for loop
        // for (int index = 0; index < arr.length; index++) {
        //     // for every element
        //     int element = arr[index];
        //     if (element == target) {
        //         return index;
        //     }
        // }

        //using for each loop

        for(int element : arr){
            if(element == target){
                return element;
            }
        }


        return -1;
    }
}
