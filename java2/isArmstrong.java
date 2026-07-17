import java.util.Scanner;

public class isArmstrong {
    public static void main(String[] args) {
        Scanner s1 = new Scanner(System.in);
        // int n = s1.nextInt();
        // boolean ans = is(n);
        // System.out.println(ans);

        for (int i = 100; i < 1000; i++) {
            if (is(i)) {
                System.out.println(i + "");
            }
        }
    }

    static boolean is(int n) {
        int original = n;
        int sum = 0;
        while (n > 0) {
            int rem = n % 10;
            n = n / 10;
            sum = sum + rem * rem * rem;
        }
        return sum == original;
    }
}
