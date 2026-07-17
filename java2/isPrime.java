// import java.util.Scanner;

// public class isPrime {
//     public static void main(String[] args) {
//         Scanner in = new Scanner(System.in);
//         int n = in.nextInt();
//         boolean ans = isPrime(n);
//         System.out.println(ans);
//     }

//     static boolean isPrime(int n){
//         if(n <= 1){
//             return false;
//         }
//         int c = 2;
//         while (c * c <= n) {
//             if(n % c ==0){
//                 return false;
//             } 
//             c++;
//         }
//         return c * c > n;
//     }
// }

import java.util.Scanner;

public class isPrime {
    public static void main(String[] args) {
        int[] arr = { 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20 };

        int count = 0;

        for (int num : arr) {
            if (Prime(num)) {
                count++;
            }
        }
        System.out.println("count of prime number is:" + count);
    }

    public static boolean Prime(int n) {
        if (n <= 1) return false;
        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) return false;
        }
        return true;
    }
}