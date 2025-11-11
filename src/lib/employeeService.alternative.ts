import { Employee } from '../types/Employee';

interface OracleWorker {
  PersonId: number;
  PersonNumber: string;
  CorrespondenceLanguage: string | null;
  BloodType: string | null;
  DateOfBirth: string;
  DateOfDeath: string | null;
  CountryOfBirth: string | null;
  RegionOfBirth: string | null;
  TownOfBirth: string | null;
  ApplicantNumber: string | null;
  CreatedBy: string;
  CreationDate: string;
  LastUpdatedBy: string;
  LastUpdateDate: string;
}

class EmployeeService {
  private apiUrl: string;
  private username: string;
  private password: string;
  private useProxy: boolean;

  constructor() {
    this.apiUrl = import.meta.env.VITE_ORACLE_API_URL || '';
    this.username = import.meta.env.VITE_ORACLE_USERNAME || '';
    this.password = import.meta.env.VITE_ORACLE_PASSWORD || '';
    // Set to true to use Vite proxy (helps with CORS)
    this.useProxy = false;
  }

  private getEmptyColumns(): Partial<Employee> {
    return {'Trx Type':'','First Name':'','Middle Name':'','Last Name':'','Login ID':'','Password':'','Email Address':'','Locale Code':'','Ctry Code':'','Ctry Sub Code':'','Ledger Code':'','Reimbursement CRN Code':'','Cash Advance Account Code':'','Active (Y/N)':'','Org Unit 1':'','Org Unit 2':'','Org Unit 3':'','Org Unit 4':'','Org Unit 5':'','Custom 6':'','Custom 7':'','Custom 8':'','Custom 9':'','Custom 10':'','Custom 11':'','Custom 12':'','Custom 13':'','Custom 14':'','Custom 15':'','Custom 16':'','Custom 17 (AP Vendor ID)':'','Custom 18':'','Custom 19':'','Custom 20':'','Custom 21':'','Concur Expense Group Hierarchy':'','Send email when the cash advance status changes':'','Send email when a cash advance is awaiting approval':'','Send email when the report status changes':'','Send email when a report is awaiting approval':'','Prompt for approver when submitting a report':'','Send email when the travel request status changes':'','Send email when a travel request is awaiting approval':'','Prompt for approver when submitting a travel request':'','Send email when the payment status changes':'','Send email when a payment is awaiting approval':'','Prompt for approver when submitting a payment':'','Prompt to add company card transactions to report':'','Send email when new company card transactions arrive':'','Send email when faxed receipts received':'','Display instructional help on the application pages':'','Display imaging introduction page':'','Employee ID of the Expense Report Approver':'','Employee ID of the Cash Advance Approver':'','Employee ID of the Request Approver':'','Employee ID of the Invoice Approver':'','Expense User (Y/N)':'','Expense and/or Cash Advance Approver (Y/N)':'','Company Card IT':'','Future Use':'','Receipt Processor':'','Future Use1':'','Import/Extract Monitor':'','Company Info IT':'','Offline User':'','Reporting Config IT':'','Invoice User':'','Invoice Approver':'','Invoice Vendor Manager':'','Expense Audit Required':'','BI Manager':'','Request User(Y/N)':'','Request Approver (Y/N)':'','Expense Report Approver Employee ID 2':'','A Payment Request has been Assigned':'','Future Use 1':'','Future Use 2':'','Tax ITistrator':'','FBT ITistrator':'','Travel Wizard User (Y/N where Y grants access to Travel component of Concur Travel & Expense)':'','Custom 22':'','Concur Invoice Group Hierarchy':'','Request Approver Employee ID 2':'','Is Non Employee (Y/N)':'','Reimbursement Type':'','ADP Employee ID':'','ADP Company Code':'','ADP Deduction Code':'','Budget Manager Employee ID':'','Budget Owner':'','Budget Viewer':'','Budget Approver':'','Budget IT':'','Future Use 12':'','Future Use 13':'','Future Use 14':'','Future Use 15':'','Future Use 16':'','Future Use 17':'','Future Use 18':'','Future Use 19':'','Future Use 20':'','Future Use 21':'','Future Use 22':'','Future Use 23':'','Future Use 24':'','Future Use 25':'','Future Use 26':'','Future Use 27':'','Future Use 28':'','Future Use 29':'','Future Use 30':'','Future Use 31':'','Future Use 32':'','Future Use 33':'','Future Use 34':'','Future Use 35':'','Future Use 36':'','Future Use 37':'','Future Use 38':'','Future Use 39':'','Future Use 40':'','Future Use 41':'','Future Use 42':'','Future Use 43':'','Future Use 44':'','Future Use 45':'','Future Use 46':'','Future Use 47':'','Future Use 48':'','Future Use 49':'','Future Use 50':''};
  }

  async fetchAllEmployees(): Promise<Employee[]> {
    try {
      // Validate configuration
      if (!this.apiUrl) {
        throw new Error('API URL is not configured. Please check your .env file.');
      }
      if (!this.username || this.username === 'your_username') {
        throw new Error('Username is not configured. Please update VITE_ORACLE_USERNAME in .env file.');
      }
      if (!this.password || this.password === 'your_password') {
        throw new Error('Password is not configured. Please update VITE_ORACLE_PASSWORD in .env file.');
      }

      console.log('🔄 Starting to fetch employees from Oracle API...');
      console.log('API URL:', this.apiUrl);
      console.log('Using Proxy:', this.useProxy);

      let allWorkers: OracleWorker[] = [];
      let offset = 0;
      const limit = 500;
      let hasMore = true;
      let pageCount = 0;

      while (hasMore) {
        pageCount++;
        
        // Use proxy URL if enabled
        const baseUrl = this.useProxy 
          ? '/api/hcmRestApi/resources/11.13.18.05/workers'
          : this.apiUrl;
        
        const url = `${baseUrl}?limit=${limit}&offset=${offset}`;
        console.log(`📥 Fetching page ${pageCount}: offset=${offset}, limit=${limit}`);
        
        const response = await fetch(url, {
          method: 'GET',
          headers: {
            'Authorization': 'Basic ' + btoa(`${this.username}:${this.password}`),
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          }
        });

        if (!response.ok) {
          const errorText = await response.text();
          console.error('❌ API Response Error:', {
            status: response.status,
            statusText: response.statusText,
            body: errorText
          });
          throw new Error(`API error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        console.log('📦 API Response:', {
          hasItems: !!data.items,
          itemsCount: data.items?.length || 0,
          totalResults: data.totalResults,
          count: data.count,
          hasMore: data.hasMore,
          limit: data.limit,
          offset: data.offset
        });

        const workers: OracleWorker[] = data.items || [];
        
        if (workers.length === 0) {
          console.log('⚠️ No more workers found, stopping pagination');
          hasMore = false;
        } else {
          allWorkers = allWorkers.concat(workers);
          console.log(`✅ Fetched ${workers.length} employees. Total so far: ${allWorkers.length}`);
          
          // Check multiple conditions to determine if there are more pages
          if (data.hasMore === false || workers.length < limit) {
            console.log('🏁 Reached end of data');
            hasMore = false;
          } else if (data.totalResults && allWorkers.length >= data.totalResults) {
            console.log('🏁 Fetched all available records based on totalResults');
            hasMore = false;
          } else {
            offset += limit;
          }
        }
      }

      console.log(`✅ TOTAL EMPLOYEES FETCHED: ${allWorkers.length}`);

      const employees = allWorkers.map(worker => ({
        ...this.getEmptyColumns(),
        'Employee ID': worker.PersonNumber
      } as Employee));

      console.log(`✅ Transformed ${employees.length} employees for display`);
      return employees;
    } catch (error) {
      console.error('❌ Error fetching employees:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to fetch employee data');
    }
  }

  async fetchEmployeeById(id: string): Promise<Employee | null> {
    try {
      const employees = await this.fetchAllEmployees();
      return employees.find(emp => emp['Employee ID'] === id) || null;
    } catch (error) {
      console.error('Error fetching employee by ID:', error);
      throw new Error('Failed to fetch employee data');
    }
  }
}

export default new EmployeeService();
