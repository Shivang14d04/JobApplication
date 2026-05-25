package org.shivang.jobapp;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class JobAppApplication {

    public static void main(String[] args) {

        SpringApplication.run(JobAppApplication.class, args);
        System.out.println("Hello");
    }

}
