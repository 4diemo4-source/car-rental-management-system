package com.carrental.backend.repository;

import com.carrental.backend.entity.Branch;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BranchRepository
        extends JpaRepository<Branch, Integer> {

}