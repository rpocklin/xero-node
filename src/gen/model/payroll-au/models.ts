export { APIException } from '././aPIException';
export { Account } from '././account';
export { AccountType } from '././accountType';
export { AllowanceCategory } from '././allowanceCategory';
export { AllowanceType } from '././allowanceType';
export { BankAccount } from '././bankAccount';
export { CalendarType } from '././calendarType';
export { CountryOfResidence } from '././countryOfResidence';
export { DeductionLine } from '././deductionLine';
export { DeductionType } from '././deductionType';
export { DeductionTypeCalculationType } from '././deductionTypeCalculationType';
export { EarningsLine } from '././earningsLine';
export { EarningsRate } from '././earningsRate';
export { EarningsRateCalculationType } from '././earningsRateCalculationType';
export { EarningsType } from '././earningsType';
export { Employee } from '././employee';
export { EmployeeStatus } from '././employeeStatus';
export { Employees } from '././employees';
export { EmploymentBasis } from '././employmentBasis';
export { EmploymentTerminationPaymentType } from '././employmentTerminationPaymentType';
export { EmploymentType } from '././employmentType';
export { EntitlementFinalPayPayoutType } from '././entitlementFinalPayPayoutType';
export { HomeAddress } from '././homeAddress';
export { IncomeType } from '././incomeType';
export { LeaveAccrualLine } from '././leaveAccrualLine';
export { LeaveApplication } from '././leaveApplication';
export { LeaveApplications } from '././leaveApplications';
export { LeaveBalance } from '././leaveBalance';
export { LeaveCategoryCode } from '././leaveCategoryCode';
export { LeaveEarningsLine } from '././leaveEarningsLine';
export { LeaveLine } from '././leaveLine';
export { LeaveLineCalculationType } from '././leaveLineCalculationType';
export { LeaveLines } from '././leaveLines';
export { LeavePeriod } from '././leavePeriod';
export { LeavePeriodStatus } from '././leavePeriodStatus';
export { LeaveType } from '././leaveType';
export { LeaveTypeContributionType } from '././leaveTypeContributionType';
export { ManualTaxType } from '././manualTaxType';
export { OpeningBalances } from '././openingBalances';
export { PaidLeaveEarningsLine } from '././paidLeaveEarningsLine';
export { PayItem } from '././payItem';
export { PayItems } from '././payItems';
export { PayOutType } from '././payOutType';
export { PayRun } from '././payRun';
export { PayRunStatus } from '././payRunStatus';
export { PayRuns } from '././payRuns';
export { PayTemplate } from '././payTemplate';
export { PaymentFrequencyType } from '././paymentFrequencyType';
export { PayrollCalendar } from '././payrollCalendar';
export { PayrollCalendars } from '././payrollCalendars';
export { Payslip } from '././payslip';
export { PayslipLines } from '././payslipLines';
export { PayslipObject } from '././payslipObject';
export { PayslipSummary } from '././payslipSummary';
export { Payslips } from '././payslips';
export { RateType } from '././rateType';
export { ReimbursementLine } from '././reimbursementLine';
export { ReimbursementLines } from '././reimbursementLines';
export { ReimbursementType } from '././reimbursementType';
export { ResidencyStatus } from '././residencyStatus';
export { SeniorMaritalStatus } from '././seniorMaritalStatus';
export { Settings } from '././settings';
export { SettingsObject } from '././settingsObject';
export { SettingsTrackingCategories } from '././settingsTrackingCategories';
export { SettingsTrackingCategoriesEmployeeGroups } from '././settingsTrackingCategoriesEmployeeGroups';
export { SettingsTrackingCategoriesTimesheetCategories } from '././settingsTrackingCategoriesTimesheetCategories';
export { State } from '././state';
export { SuperFund } from '././superFund';
export { SuperFundProduct } from '././superFundProduct';
export { SuperFundProducts } from '././superFundProducts';
export { SuperFundType } from '././superFundType';
export { SuperFunds } from '././superFunds';
export { SuperLine } from '././superLine';
export { SuperMembership } from '././superMembership';
export { SuperannuationCalculationType } from '././superannuationCalculationType';
export { SuperannuationContributionType } from '././superannuationContributionType';
export { SuperannuationLine } from '././superannuationLine';
export { TFNExemptionType } from '././tFNExemptionType';
export { TaxDeclaration } from '././taxDeclaration';
export { TaxLine } from '././taxLine';
export { TaxScaleType } from '././taxScaleType';
export { Timesheet } from '././timesheet';
export { TimesheetLine } from '././timesheetLine';
export { TimesheetObject } from '././timesheetObject';
export { TimesheetStatus } from '././timesheetStatus';
export { Timesheets } from '././timesheets';
export { ValidationError } from '././validationError';
export { WorkCondition } from '././workCondition';
import { AxiosRequestConfig } from 'axios';
import { APIException } from '././aPIException';
import { Account } from '././account';
import { AccountType } from '././accountType';
import { AllowanceCategory } from '././allowanceCategory';
import { AllowanceType } from '././allowanceType';
import { BankAccount } from '././bankAccount';
import { CalendarType } from '././calendarType';
import { CountryOfResidence } from '././countryOfResidence';
import { DeductionLine } from '././deductionLine';
import { DeductionType } from '././deductionType';
import { DeductionTypeCalculationType } from '././deductionTypeCalculationType';
import { EarningsLine } from '././earningsLine';
import { EarningsRate } from '././earningsRate';
import { EarningsRateCalculationType } from '././earningsRateCalculationType';
import { EarningsType } from '././earningsType';
import { Employee } from '././employee';
import { EmployeeStatus } from '././employeeStatus';
import { Employees } from '././employees';
import { EmploymentBasis } from '././employmentBasis';
import { EmploymentTerminationPaymentType } from '././employmentTerminationPaymentType';
import { EmploymentType } from '././employmentType';
import { EntitlementFinalPayPayoutType } from '././entitlementFinalPayPayoutType';
import { HomeAddress } from '././homeAddress';
import { IncomeType } from '././incomeType';
import { LeaveAccrualLine } from '././leaveAccrualLine';
import { LeaveApplication } from '././leaveApplication';
import { LeaveApplications } from '././leaveApplications';
import { LeaveBalance } from '././leaveBalance';
import { LeaveCategoryCode } from '././leaveCategoryCode';
import { LeaveEarningsLine } from '././leaveEarningsLine';
import { LeaveLine } from '././leaveLine';
import { LeaveLineCalculationType } from '././leaveLineCalculationType';
import { LeaveLines } from '././leaveLines';
import { LeavePeriod } from '././leavePeriod';
import { LeavePeriodStatus } from '././leavePeriodStatus';
import { LeaveType } from '././leaveType';
import { LeaveTypeContributionType } from '././leaveTypeContributionType';
import { ManualTaxType } from '././manualTaxType';
import { OpeningBalances } from '././openingBalances';
import { PaidLeaveEarningsLine } from '././paidLeaveEarningsLine';
import { PayItem } from '././payItem';
import { PayItems } from '././payItems';
import { PayOutType } from '././payOutType';
import { PayRun } from '././payRun';
import { PayRunStatus } from '././payRunStatus';
import { PayRuns } from '././payRuns';
import { PayTemplate } from '././payTemplate';
import { PaymentFrequencyType } from '././paymentFrequencyType';
import { PayrollCalendar } from '././payrollCalendar';
import { PayrollCalendars } from '././payrollCalendars';
import { Payslip } from '././payslip';
import { PayslipLines } from '././payslipLines';
import { PayslipObject } from '././payslipObject';
import { PayslipSummary } from '././payslipSummary';
import { Payslips } from '././payslips';
import { RateType } from '././rateType';
import { ReimbursementLine } from '././reimbursementLine';
import { ReimbursementLines } from '././reimbursementLines';
import { ReimbursementType } from '././reimbursementType';
import { ResidencyStatus } from '././residencyStatus';
import { SeniorMaritalStatus } from '././seniorMaritalStatus';
import { Settings } from '././settings';
import { SettingsObject } from '././settingsObject';
import { SettingsTrackingCategories } from '././settingsTrackingCategories';
import { SettingsTrackingCategoriesEmployeeGroups } from '././settingsTrackingCategoriesEmployeeGroups';
import { SettingsTrackingCategoriesTimesheetCategories } from '././settingsTrackingCategoriesTimesheetCategories';
import { State } from '././state';
import { SuperFund } from '././superFund';
import { SuperFundProduct } from '././superFundProduct';
import { SuperFundProducts } from '././superFundProducts';
import { SuperFundType } from '././superFundType';
import { SuperFunds } from '././superFunds';
import { SuperLine } from '././superLine';
import { SuperMembership } from '././superMembership';
import { SuperannuationCalculationType } from '././superannuationCalculationType';
import { SuperannuationContributionType } from '././superannuationContributionType';
import { SuperannuationLine } from '././superannuationLine';
import { TFNExemptionType } from '././tFNExemptionType';
import { TaxDeclaration } from '././taxDeclaration';
import { TaxLine } from '././taxLine';
import { TaxScaleType } from '././taxScaleType';
import { Timesheet } from '././timesheet';
import { TimesheetLine } from '././timesheetLine';
import { TimesheetObject } from '././timesheetObject';
import { TimesheetStatus } from '././timesheetStatus';
import { Timesheets } from '././timesheets';
import { ValidationError } from '././validationError';
import { WorkCondition } from '././workCondition';

/* tslint:disable:no-unused-variable */
let primitives = [
                    "string",
                    "boolean",
                    "double",
                    "integer",
                    "long",
                    "float",
                    "number",
                    "any"
                 ];
                 
let enumsMap: {[index: string]: any} = {
        "AccountType": AccountType,
        "AllowanceCategory": AllowanceCategory,
        "AllowanceType": AllowanceType,
        "CalendarType": CalendarType,
        "CountryOfResidence": CountryOfResidence,
        "DeductionType.DeductionCategoryEnum": DeductionType.DeductionCategoryEnum,
        "DeductionTypeCalculationType": DeductionTypeCalculationType,
        "EarningsRateCalculationType": EarningsRateCalculationType,
        "EarningsType": EarningsType,
        "Employee.GenderEnum": Employee.GenderEnum,
        "Employee.TerminationReasonEnum": Employee.TerminationReasonEnum,
        "EmployeeStatus": EmployeeStatus,
        "EmploymentBasis": EmploymentBasis,
        "EmploymentTerminationPaymentType": EmploymentTerminationPaymentType,
        "EmploymentType": EmploymentType,
        "EntitlementFinalPayPayoutType": EntitlementFinalPayPayoutType,
        "IncomeType": IncomeType,
        "LeaveCategoryCode": LeaveCategoryCode,
        "LeaveLineCalculationType": LeaveLineCalculationType,
        "LeavePeriodStatus": LeavePeriodStatus,
        "LeaveTypeContributionType": LeaveTypeContributionType,
        "ManualTaxType": ManualTaxType,
        "PayOutType": PayOutType,
        "PayRunStatus": PayRunStatus,
        "PaymentFrequencyType": PaymentFrequencyType,
        "RateType": RateType,
        "ResidencyStatus": ResidencyStatus,
        "SeniorMaritalStatus": SeniorMaritalStatus,
        "State": State,
        "SuperFundType": SuperFundType,
        "SuperannuationCalculationType": SuperannuationCalculationType,
        "SuperannuationContributionType": SuperannuationContributionType,
        "TFNExemptionType": TFNExemptionType,
        "TaxScaleType": TaxScaleType,
        "TimesheetStatus": TimesheetStatus,
        "WorkCondition": WorkCondition,
}

let typeMap: {[index: string]: any} = {
    "APIException": APIException,
    "Account": Account,
    "BankAccount": BankAccount,
    "DeductionLine": DeductionLine,
    "DeductionType": DeductionType,
    "EarningsLine": EarningsLine,
    "EarningsRate": EarningsRate,
    "Employee": Employee,
    "Employees": Employees,
    "HomeAddress": HomeAddress,
    "LeaveAccrualLine": LeaveAccrualLine,
    "LeaveApplication": LeaveApplication,
    "LeaveApplications": LeaveApplications,
    "LeaveBalance": LeaveBalance,
    "LeaveEarningsLine": LeaveEarningsLine,
    "LeaveLine": LeaveLine,
    "LeaveLines": LeaveLines,
    "LeavePeriod": LeavePeriod,
    "LeaveType": LeaveType,
    "OpeningBalances": OpeningBalances,
    "PaidLeaveEarningsLine": PaidLeaveEarningsLine,
    "PayItem": PayItem,
    "PayItems": PayItems,
    "PayRun": PayRun,
    "PayRuns": PayRuns,
    "PayTemplate": PayTemplate,
    "PayrollCalendar": PayrollCalendar,
    "PayrollCalendars": PayrollCalendars,
    "Payslip": Payslip,
    "PayslipLines": PayslipLines,
    "PayslipObject": PayslipObject,
    "PayslipSummary": PayslipSummary,
    "Payslips": Payslips,
    "ReimbursementLine": ReimbursementLine,
    "ReimbursementLines": ReimbursementLines,
    "ReimbursementType": ReimbursementType,
    "Settings": Settings,
    "SettingsObject": SettingsObject,
    "SettingsTrackingCategories": SettingsTrackingCategories,
    "SettingsTrackingCategoriesEmployeeGroups": SettingsTrackingCategoriesEmployeeGroups,
    "SettingsTrackingCategoriesTimesheetCategories": SettingsTrackingCategoriesTimesheetCategories,
    "SuperFund": SuperFund,
    "SuperFundProduct": SuperFundProduct,
    "SuperFundProducts": SuperFundProducts,
    "SuperFunds": SuperFunds,
    "SuperLine": SuperLine,
    "SuperMembership": SuperMembership,
    "SuperannuationLine": SuperannuationLine,
    "TaxDeclaration": TaxDeclaration,
    "TaxLine": TaxLine,
    "Timesheet": Timesheet,
    "TimesheetLine": TimesheetLine,
    "TimesheetObject": TimesheetObject,
    "Timesheets": Timesheets,
    "ValidationError": ValidationError,
}

export class ObjectSerializer {
    public static findCorrectType(data: any, expectedType: string) {
        if (data == undefined) {
            return expectedType;
        } else if (primitives.indexOf(expectedType.toLowerCase()) !== -1) {
            return expectedType;
        } else if (expectedType === "Date") {
            return expectedType;
        } else {
            if (enumsMap[expectedType]) {
                return expectedType;
            }

            if (!typeMap[expectedType]) {
                return expectedType; // w/e we don't know the type
            }

            // Check the discriminator
            let discriminatorProperty = typeMap[expectedType].discriminator;
            if (discriminatorProperty == null) {
                return expectedType; // the type does not have a discriminator. use it.
            } else {
                if (data[discriminatorProperty]) {
                    var discriminatorType = data[discriminatorProperty];
                    if(typeMap[discriminatorType]){
                        return discriminatorType; // use the type given in the discriminator
                    } else {
                        return expectedType; // discriminator did not map to a type
                    }
                } else {
                    return expectedType; // discriminator was not present (or an empty string)
                }
            }
        }
    }

    public static serialize(data: any, type: string) {
        if (data == undefined) {
            return data;
        } else if (primitives.indexOf(type.toLowerCase()) !== -1) {
            return data;
        } else if (type.lastIndexOf("Array<", 0) === 0) { // string.startsWith pre es6
            let subType: string = type.replace("Array<", ""); // Array<Type> => Type>
            subType = subType.substring(0, subType.length - 1); // Type> => Type
            let transformedData: any[] = [];
            for (let [index, date] of Object.entries(data)) {                  
                transformedData.push(ObjectSerializer.serialize(date, subType));
            }
            if(subType === 'string') {
                return transformedData.join(',')
            } else {
                return transformedData
            }
        } else if (type === "Date") {
            return data.toISOString();
        } else {
            if (enumsMap[type]) {
                return data;
            }
            if (!typeMap[type]) { // in case we dont know the type
                return data;
            }
            
            // Get the actual type of this object
            type = this.findCorrectType(data, type);

            // get the map for the correct type.
            let attributeTypes = typeMap[type].getAttributeTypeMap();
            let instance: {[index: string]: any} = {};
            for (let [index, attributeType] of Object.entries(attributeTypes)) {
                instance[attributeType['baseName']] = ObjectSerializer.serialize(data[attributeType['name']], attributeType['type']);
            }
            return instance;
        }
    }

    public static deserializeDateFormats(type: string, data: any) {
        const isDate = new Date(data)
        if (isNaN(isDate.getTime())) {
            const re = /-?\d+/;
            const m = re.exec(data);
            return new Date(parseInt(m[0], 10));
        } else {
            return isDate
        }
    }

    public static deserialize(data: any, type: string) {
        // polymorphism may change the actual type.
        type = ObjectSerializer.findCorrectType(data, type);
        if (data == undefined) {
            return data;
        } else if (primitives.indexOf(type.toLowerCase()) !== -1) {
            if (type === "string" && data.toString().substring(0, 6) === "/Date(") {
                return this.deserializeDateFormats(type, data) // For MS dates that are of type 'string'
            }
            else {
                return data;
            }
        } else if (type.lastIndexOf("Array<", 0) === 0) { // string.startsWith pre es6
            let subType: string = type.replace("Array<", ""); // Array<Type> => Type>
            subType = subType.substring(0, subType.length - 1); // Type> => Type
            let transformedData: any[] = [];
            // Asset API returns string even for Array<Model>
            const dataFormatted = typeof data == 'string' ? JSON.parse(data) : data
            for (let [index, currentData] of Object.entries(dataFormatted)) {
                transformedData.push(ObjectSerializer.deserialize(currentData, subType));
            }
            return transformedData;
        } else if (type === "Date") {
            return this.deserializeDateFormats(type, data)
        } else {
            if (enumsMap[type]) {// is Enum
                return data;
            }

            if (!typeMap[type]) { // dont know the type
                return data;
            }
            let instance = new typeMap[type]();
            let attributeTypes = typeMap[type].getAttributeTypeMap();
            for (let [index, attributeType] of Object.entries(attributeTypes)) {
                instance[attributeType['name']] = ObjectSerializer.deserialize(data[attributeType['baseName']], attributeType['type']);
            }
            return instance;
        }
    }
}

export interface Authentication {
    /**
    * Apply authentication settings to header and query params.
    */
    applyToRequest(requestOptions: AxiosRequestConfig): Promise<void> | void;
}

export class HttpBasicAuth implements Authentication {
    public username: string = '';
    public password: string = '';

    applyToRequest(requestOptions: AxiosRequestConfig): void {
        requestOptions.auth = {
            username: this.username, password: this.password
        }
    }
}

export class ApiKeyAuth implements Authentication {
    public apiKey: string = '';

    constructor(private location: string, private paramName: string) {
    }

    applyToRequest(requestOptions: AxiosRequestConfig): void {
        if (this.location == "query") {
            (<any>requestOptions.params)[this.paramName] = this.apiKey;
        } else if (this.location == "header" && requestOptions && requestOptions.headers) {
            requestOptions.headers[this.paramName] = this.apiKey;
        }
    }
}

export class OAuth implements Authentication {
    public accessToken: string = '';

    applyToRequest(requestOptions: AxiosRequestConfig): void {
        if (requestOptions && requestOptions.headers) {
            requestOptions.headers["Authorization"] = "Bearer " + this.accessToken;
        }
    }
}

export class VoidAuth implements Authentication {
    public username: string = '';
    public password: string = '';

    applyToRequest(_): void {
        // Do nothing
    }
}
