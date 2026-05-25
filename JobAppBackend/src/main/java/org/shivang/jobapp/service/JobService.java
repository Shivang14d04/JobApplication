package org.shivang.jobapp.service;

import org.shivang.jobapp.model.JobPost;
import org.shivang.jobapp.repo.JobRepo;

import java.util.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class JobService {
    @Autowired
    public JobRepo repo;


    // method to add a jobPost
    public void addJob(JobPost jobPost) {
        repo.save(jobPost);

    }


    //method to return all JobPosts
    public List<JobPost> getAllJobs() {
        return repo.findAll();


    }

    public JobPost getPost(int postId ) {
        return repo.findById(postId).orElse(new JobPost());
    }

    public void updatePost(JobPost jobPost) {
         repo.save(jobPost);
    }

    public void deletePost(int jobId) {
        repo.deleteById(jobId);
    }

    public void load() {
        List<JobPost> jobs =
                new ArrayList<>(List.of(
                        new JobPost(1, "Software Engineer", "Exciting opportunity for a skilled software engineer.", 3, List.of("Java", "Spring", "SQL","API")),
                        new JobPost(2, "Data Scientist", "Join our data science team and work on cutting-edge projects.", 5, List.of("Python", "Machine Learning", "TensorFlow","API")),
                        new JobPost(3, "Frontend Developer", "Create API amazing user interfaces with our talented frontend team.", 2, List.of("JavaScript", "React", "CSS","API")),
                        new JobPost(4, "Network Engineer", "Design and API maintain our robust network infrastructure.", 4, List.of("Cisco", "Routing", "Firewalls")),
                        new JobPost(5, "UX Designer", "Shape the user experience with your creative design skills.", 3, List.of("UI/UX Design", "Adobe XD", "Prototyping"))

                ));

        repo.saveAll(jobs);
            repo.saveAll(jobs);
    }

    public List<JobPost> search(String keyword) {
      return  repo.findByPostProfileContainingOrPostDescContaining(keyword,keyword);
    }
}
