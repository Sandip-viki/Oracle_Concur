import express from 'express';
import pg from 'pg';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.BACKEND_PORT || 3001;
const { Pool } = pg;

const pool = new Pool({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

app.use(cors());
app.use(express.json());

// Get all employees from database
app.get('/api/employees', async (req, res) => {
  try {
    console.log('📥 Request received for /api/employees');
    
    // Check if table exists
    const tableCheck = await pool.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_name = $1
      );
    `, [process.env.DB_TABLE]);

    if (!tableCheck.rows[0].exists) {
      console.log('⚠️ Table does not exist yet');
      return res.json([]);
    }

    const result = await pool.query(`
      SELECT * FROM ${process.env.DB_TABLE}
      ORDER BY employee_id
    `);
    
    const employees = result.rows.map(row => ({
      'Trx Type': row.type || '305',
      'First Name': row.first_name || '',
      'Middle Name': row.middle_name || '',
      'Last Name': row.last_name || '',
      'Employee ID': row.employee_id || '',
      'Login ID': row.login_id || '',
      'Password': row.password || '',
      'Email Address': row.email_address || '',
      'Locale Code': row.locale_code || '',
      'Ctry Code': row.ctry_code || '',
      'Ctry Sub Code': row.ctry_sub_code || '',
      'Ledger Code': row.ledger_code || '',
      'Reimbursement CRN Code': row.reimbursement_crn_code || '',
      'Cash Advance Account Code': row.cash_advance_account_code || '',
      'Active (Y/N)': row.active_yn || '',
      'Org Unit 1': row.org_unit_1 || '',
      'Org Unit 2': row.org_unit_2 || '',
      'Org Unit 3': row.org_unit_3 || '',
      'Org Unit 4': row.org_unit_4 || '',
      'Org Unit 5': row.org_unit_5 || '',
      ...mapAllColumns(row)
    }));

    console.log(`✅ Fetched ${employees.length} employees from database`);
    res.json(employees);
  } catch (error) {
    console.error('❌ Database error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Get total count
app.get('/api/employees/count', async (req, res) => {
  try {
    // Check if table exists
    const tableCheck = await pool.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_name = $1
      );
    `, [process.env.DB_TABLE]);

    if (!tableCheck.rows[0].exists) {
      return res.json({ total: 0 });
    }

    const result = await pool.query(`SELECT COUNT(*) FROM ${process.env.DB_TABLE}`);
    res.json({ total: parseInt(result.rows[0].count) });
  } catch (error) {
    console.error('❌ Database error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

function mapAllColumns(row) {
  return {
    'Custom 6': row.custom_6 || '',
    'Custom 7': row.custom_7 || '',
    'Custom 8': row.custom_8 || '',
    'Custom 9': row.custom_9 || '',
    'Custom 10': row.custom_10 || '',
    'Custom 11': row.custom_11 || '',
    'Custom 12': row.custom_12 || '',
    'Custom 13': row.custom_13 || '',
    'Custom 14': row.custom_14 || '',
    'Custom 15': row.custom_15 || '',
    'Custom 16': row.custom_16 || '',
    'Custom 17 (AP Vendor ID)': row.custom_17_ap_vendor_id || '',
    'Custom 18': row.custom_18 || '',
    'Custom 19': row.custom_19 || '',
    'Custom 20': row.custom_20 || '',
    'Custom 21': row.custom_21 || '',
    'Custom 22': row.custom_22 || '',
    'Concur Expense Group Hierarchy': row.concur_expense_group_hierarchy || '',
    'Concur Invoice Group Hierarchy': row.concur_invoice_group_hierarchy || '',
    'Expense User (Y/N)': row.expense_user_yn || '',
    'Request User(Y/N)': row.request_user_yn || '',
    'Invoice User': row.invoice_user || '',
    'Reimbursement Type': row.reimbursement_type || '',
    'Is Non Employee (Y/N)': row.is_non_employee_yn || ''
  };
}

// Test database connection on startup
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ Database connection failed:', err.message);
  } else {
    console.log('✅ Database connected successfully');
  }
});

app.listen(PORT, () => {
  console.log(`\n🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📊 API: http://localhost:${PORT}/api/employees`);
  console.log(`📊 Count: http://localhost:${PORT}/api/employees/count\n`);
});
