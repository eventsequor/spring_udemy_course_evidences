package com.eventsequor.backend_crud_products;


public class Delete {

    private int number;
    private static int nameNumber = 0;

    private static final Object syncObject = new Object();

    public Delete() {
        number = 0;
    }

    public static void main(String[] args) {
        new Thread(task).start();
        new Thread(task).start();

    }

    public void add() {
        System.out.printf("add:: I am the thread: %s the counter is: %s%n", Thread.currentThread().getName(), this.number);
        try {
            Thread.sleep(1000);
        } catch (InterruptedException e) {
            throw new RuntimeException(e);
        }
        if (this.number < 5)
            this.number++;
        else
            addThree(2);
    }

    public void addThree(int number2) {
        synchronized (syncObject) {
            System.out.printf("addThree:: I am the thread: %s the counter is: %s%n", Thread.currentThread().getName(), this.number);

            this.number++;
            try {
                Thread.sleep(1000);
            } catch (InterruptedException e) {
                throw new RuntimeException(e);
            }
            if (number2 > 0)
                addThree(--number2);
        }
    }

    public int getNumber() {
        return number;
    }

    public static Runnable task = () -> {
        Thread.currentThread().setName("Thread " + nameNumber++);
        Delete delete = new Delete();
        int times = 10;
        while (--times > 0) {
            delete.add();
        }
    };
}


