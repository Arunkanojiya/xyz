public class butterfyPattern {
    public static void main(String[] args) {
        int n = 5;
        for (int i = 1; i <= n; i++) {

            // 1 part
            for (int j = 1; j <= i; j++) {
                System.out.print("* ");
            }
            // space
            int space = 2 * (n - i);
            for (int j = 1; j <= space; j++) {
                System.out.print("  ");
            }

            // second part
            for (int j = 1; j <= i; j++) {
                System.out.print("* ");
            }
            System.out.println();

        // }

        // // second part
        // for (int i = n; i >= 1; i--) {

        //     // 1 part
        //     for (int j = 1; j <= i; j++) {
        //         System.out.print("* ");
        //     }
        //     // space
        //     int space = 2 * (n - i);
        //     for (int j = 1; j <= space; j++) {
        //         System.out.print("  ");
        //     }

        //     // second part
        //     for (int j = 1; j <= i; j++) {
        //         System.out.print("* ");
        //     }
        //     System.out.println();

        }
    }
}
