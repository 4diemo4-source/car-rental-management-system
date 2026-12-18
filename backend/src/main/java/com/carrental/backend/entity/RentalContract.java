package com.carrental.backend.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "Rental_Contract")
public class RentalContract {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "Rental_Contract_Id")
    private Integer rentalContractId;

    @Column(name = "Customer_Id")
    private Integer customerId;

    @Column(name = "Vehicle_Id")
    private Integer vehicleId;

    @Column(name = "Insurance_Id")
    private Integer insuranceId;

    @Column(name = "Employee_Id")
    private Integer employeeId;

    @Column(name = "Start_Date")
    private LocalDate startDate;

    @Column(name = "End_Date")
    private LocalDate endDate;

    @Column(name = "Total_Amount")
    private BigDecimal totalAmount;

    @Column(name = "Branch_Id")
    private String branchId;

    public void setRentalContractId(Integer rentalContractId) {
        this.rentalContractId = rentalContractId;
    }

    public void setCustomerId(Integer customerId) {
        this.customerId = customerId;
    }

    public void setVehicleId(Integer vehicleId) {
        this.vehicleId = vehicleId;
    }

    public void setInsuranceId(Integer insuranceId) {
        this.insuranceId = insuranceId;
    }

    public void setEmployeeId(Integer employeeId) {
        this.employeeId = employeeId;
    }

    public void setStartDate(LocalDate startDate) {
        this.startDate = startDate;
    }

    public void setEndDate(LocalDate endDate) {
        this.endDate = endDate;
    }

    public void setTotalAmount(BigDecimal totalAmount) {
        this.totalAmount = totalAmount;
    }

    public void setBranchId(String branchId) {
        this.branchId = branchId;
    }

    public Integer getRentalContractId() {
        return rentalContractId;
    }

    public Integer getCustomerId() {
        return customerId;
    }

    public Integer getVehicleId() {
        return vehicleId;
    }

    public Integer getInsuranceId() {
        return insuranceId;
    }

    public Integer getEmployeeId() {
        return employeeId;
    }

    public LocalDate getStartDate() {
        return startDate;
    }

    public LocalDate getEndDate() {
        return endDate;
    }

    public BigDecimal getTotalAmount() {
        return totalAmount;
    }

    public String getBranchId() {
        return branchId;
    }

    public RentalContract() {
    }
}