package org.shivang.jobapp;

import org.shivang.jobapp.model.JobPost;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.shivang.jobapp.service.JobService;

import java.util.List;

@RestController
@CrossOrigin("http://localhost:3000")
public class JobController {
 @Autowired
    private JobService service;

 @GetMapping("jobPosts")
 public List<JobPost> getAllJobs(){
     return service.getAllJobs();
 }

 @GetMapping("jobPost/{postId}")
    private JobPost getPost(@PathVariable int postId){
     return service.getPost(postId
     );
 }
 @PostMapping("jobPost")
 public JobPost addJob(@RequestBody JobPost jobPost){
    service.addJob(jobPost);
    return service.getPost(jobPost.getPostId());
 }

 @PutMapping("jobPost")
 public JobPost updatePost(@RequestBody JobPost jobPost){
     service.updatePost(jobPost);
     return service.getPost(jobPost.getPostId());
 }

 @DeleteMapping("jobPost/{jobId}")
 public String deletePost(@PathVariable int jobId){
        service.deletePost(jobId);
        return "Deleted";
 }
 @GetMapping("load")
 public String loadData(){
     service.load();
     return "success";
 }

 @GetMapping("jobPosts/keyword/{keyword}")
 public List<JobPost> searchByKeyword(@PathVariable("keyword") String keyword){
    return service.search(keyword);
 }
}