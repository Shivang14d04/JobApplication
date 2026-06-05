package org.shivang.jobapp.aop;

import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class LoggingAspect {

    private static final Logger LOGGER = LoggerFactory.getLogger(LoggingAspect.class);

    @Pointcut("execution(* org.shivang.jobapp.service.JobService.*(..))")
    public void serviceMethods() {}

    @Pointcut("execution(* org.shivang.jobapp.JobController.*(..))")
    public void controllerMethods() {}

    @Before("serviceMethods() || controllerMethods()")
    public void logBeforeMethod(JoinPoint joinPoint) {
        LOGGER.info("AOP Log - Method Called: {} with arguments: {}", 
            joinPoint.getSignature().toShortString(), 
            joinPoint.getArgs());
    }

    @AfterReturning(pointcut = "serviceMethods() || controllerMethods()", returning = "result")
    public void logAfterReturning(JoinPoint joinPoint, Object result) {
        LOGGER.info("AOP Log - Method Completed Successfully: {}. Result size/value: {}", 
            joinPoint.getSignature().toShortString(), 
            result);
    }

    @AfterThrowing(pointcut = "serviceMethods() || controllerMethods()", throwing = "error")
    public void logAfterThrowing(JoinPoint joinPoint, Throwable error) {
        LOGGER.error("AOP Log - Method Failed: {} with exception: {}", 
            joinPoint.getSignature().toShortString(), 
            error.getMessage());
    }

    @Around("serviceMethods()")
    public Object monitorExecutionTime(ProceedingJoinPoint proceedingJoinPoint) throws Throwable {
        long start = System.currentTimeMillis();
        
        Object result = proceedingJoinPoint.proceed();
        
        long executionTime = System.currentTimeMillis() - start;
        LOGGER.info("AOP Log - Performance: {} took {} ms", 
            proceedingJoinPoint.getSignature().toShortString(), 
            executionTime);
        
        return result;
    }
}
