// q. arr =  { 5, 0, 2, 0, 4, 1, 0 };
// ans = {5,2,4,1,0,0,0}

import java.util.Arrays;

public class q1 {
    public static void main(String[] args) {
        int[] arr = { 5, 0, 2, 0, 4, 1, 0 };

        // moveZeros(arr);
        swapping(arr);

        System.out.println(Arrays.toString(arr));
    }

    static void moveZeros(int[] arr) {
        int n = arr.length;
        int pos = 0;
        for (int i = 0; i < n; i++) {
            if(arr[i] != 0){
                    arr[pos] = arr[i];
                pos++;
            }
        }

        while(pos < n){
            arr[pos] = 0;
            pos++;
        }
    }

    static void  swapping(int[] arr){
        int pos = 0;
        for(int i=0;i< arr.length;i++){
            if(arr[i] != 0){
                if(i != pos){
                    int temp = arr[i];
                    arr[i] = arr[pos];
                    arr[pos] = temp;
                }
            pos++;
            }
        }
    }
}
