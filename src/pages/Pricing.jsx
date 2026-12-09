import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import PageLayout from '../components/PageLayout.jsx';
import FormInput from '../components/FormInput.jsx';


const lenders = [
  {
    name: 'OCMBC',
    product: 'DSCR 30-Year Fixed',
    minCreditScore: 660,
    minLoanAmount: 75000,
    minPropertyValue: 100000,
    maxLtv: 80,
    loanProducts: ['dscr'],
    propertyTypes: ['singleFamily', 'twoToFour', 'condo'],
    loanPurposes: ['purchase', 'rateTerm', 'cashOut'],
  },
  {
    name: 'BPL',
    product: 'Bridge Loan',
    minCreditScore: 620,
    minLoanAmount: 100000,
    minPropertyValue: 150000,
    maxLtv: 75,
    loanProducts: ['bridge'],
    propertyTypes: ['singleFamily', 'twoToFour'],
    loanPurposes: ['purchase', 'cashOut'],
  },
];

export default function Pricing() {
  const [loanProduct, setLoanProduct] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [loanType, setLoanType] = useState('');
  const [propertyValue, setPropertyValue] = useState('');
  const [loanAmount, setLoanAmount] = useState('');
  const [creditScore, setCreditScore] = useState('');
  const [refinanceType, setRefinanceType] = useState('');

  const { leadId } = useParams();
  const navigate = useNavigate();
  const [borrower, setBorrower] = useState({});
  const [loadState, setLoadState] = useState({ id: null, loading: true, error: '' });

  useEffect(() => {
    if (!leadId) return;
    const controller = new AbortController();
    setLoadState({ id: leadId, loading: true, error: '' });
    async function loadLead() {
      try {
        const response = await fetch(`/api/leads/${encodeURIComponent(leadId)}`, {
          credentials: 'same-origin', cache: 'no-store', signal: controller.signal,
        });
        if (controller.signal.aborted) return;
        if (response.status === 401) {
          navigate('/', { replace: true });
          return;
        }
        if (response.status === 404) throw new Error('Lead not found. It may have been removed.');
        if (response.status === 400) throw new Error('Invalid lead ID.');
        if (!response.ok) throw new Error('Unable to load borrower information.');
        const lead = await response.json();
        if (controller.signal.aborted) return;
        setBorrower(lead);
        setCreditScore(lead.creditScore ?? '');
        setLoanAmount(lead.loanAmount ?? '');
        setPropertyValue(lead.propertyValue ?? '');
        setLoanType(['purchase', 'refinance'].includes(lead.loanType?.toLowerCase())
          ? lead.loanType.toLowerCase() : '');
        setLoanProduct(['dscr', 'bridge'].includes(lead.loanProduct) ? lead.loanProduct : '');
        setPropertyType(['singleFamily', 'twoToFour', 'condo'].includes(lead.propertyType) ? lead.propertyType : '');
        setRefinanceType(['cashOut', 'rateTerm'].includes(lead.refinanceType) ? lead.refinanceType : '');
        setLoadState({ id: leadId, loading: false, error: '' });
      } catch (err) {
        if (!controller.signal.aborted) {
          setLoadState({ id: leadId, loading: false, error: err.message });
        }
      }
    }
    void loadLead();
    return () => controller.abort();
  }, [leadId, navigate]);

  // Automatically calculate loan-to-value.
  const ltv =
    Number(propertyValue) > 0
      ? (Number(loanAmount) / Number(propertyValue)) * 100
      : 0;

  // Require valid loan inputs before evaluating lenders.
  const hasValidLoan =
    ['purchase', 'refinance'].includes(loanType) &&
    Boolean(loanProduct) && Boolean(propertyType) &&
    (loanType !== 'refinance' || Boolean(refinanceType)) &&
    [propertyValue, loanAmount, creditScore].every((value) => Number.isFinite(Number(value))) &&
    Number.isInteger(Number(creditScore)) &&
    Number(propertyValue) > 0 &&
    Number(loanAmount) > 0 &&
    Number(creditScore) >= 300 &&
    Number(creditScore) <= 850;

  // Evaluate every lender and explain any failed requirements.
  const lenderResults = hasValidLoan
    ? lenders.map((lender) => {
        const reasons = [];

        if (Number(creditScore) < lender.minCreditScore) {
          reasons.push(
            `Minimum credit score: ${lender.minCreditScore}`
          );
        }

        if (Number(loanAmount) < lender.minLoanAmount) {
          reasons.push(
            `Minimum loan amount: $${lender.minLoanAmount.toLocaleString()}`
          );
        }

        if (Number(propertyValue) < lender.minPropertyValue) {
          reasons.push(
            `Minimum property value: $${lender.minPropertyValue.toLocaleString()}`
          );
        }

        if (ltv > lender.maxLtv) {
          reasons.push(`Maximum LTV: ${lender.maxLtv}%`);
        }

        if (!lender.loanProducts.includes(loanProduct)) {
          reasons.push('Loan product not supported');
        }

        if (!lender.propertyTypes.includes(propertyType)) {
          reasons.push('Property type not supported');
        }

        const purpose =
          loanType === 'purchase' ? 'purchase' : refinanceType;

        if (!lender.loanPurposes.includes(purpose)) {
          reasons.push('Loan purpose not supported');
        }

        return {
          ...lender,
          eligible: reasons.length === 0,
          reasons,
        };
      })
    : [];

  const eligibleCount = lenderResults.filter(
    (lender) => lender.eligible
  ).length;

  if (!leadId || loadState.id !== leadId || loadState.loading || loadState.error) {
    const loading = leadId && (loadState.id !== leadId || loadState.loading);
    return (
      <PageLayout showBackButton>
        <div className="page-container">
          <section className="content-card table-state">
            <h1>Loan Pricing</h1>
            <p role={loadState.error && !loading ? 'alert' : 'status'}>
              {!leadId ? 'Select a borrower from your leads to view pricing.'
                : loading ? 'Loading borrower information…' : loadState.error}
            </p>
            <Link to="/leads" className="table-link">Back to leads</Link>
          </section>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout showBackButton>
      <div className="page-container">

        {/* Page heading */}
        <section className="pricing-heading">
          <div>
            <p className="page-label">Loan Pricing</p>
            <h1>Find the right lending fit.</h1>
            <p>
              Build a loan scenario and compare your options at a glance.
            </p>
          </div>
        </section>

        <div className="pricing-grid">

          {/* Borrower information */}
          <section className="content-card">
            <div className="card-heading">
              <h2>Borrower profile</h2>
              <p>Selected borrower and property information</p>
            </div>

            <div className="loan-details">
              {[
                ['loanOfficer', 'Loan Officer'], ['fullName', 'Full Name'],
                ['email', 'Email'], ['phone', 'Phone'], ['address', 'Address'],
                ['city', 'City'], ['state', 'State'], ['zip', 'ZIP'], ['dateAdded', 'Date Added'],
              ].map(([field, label]) => (
                <FormInput
                  key={field}
                  id={`borrower-${field}`}
                  label={label}
                  value={borrower[field] ?? ''}
                  onChange={(event) => setBorrower((previous) => ({
                    ...previous, [field]: event.target.value,
                  }))}
                />
              ))}
            </div>
          </section>

          {/* Reactive loan inputs */}
          <section className="content-card">
            <div className="card-heading">
              <h2>Loan Scenario</h2>
              <p>
                Change the loan details to automatically update eligibility.
              </p>
            </div>

            <form
              className="pricing-form scenario-form"
              onSubmit={(event) => event.preventDefault()}
            >
              <fieldset className="loan-type-fieldset">
                <legend>Loan Type</legend>

                <div className="radio-options">
                  <label className="radio-option">
                    <input
                      type="radio"
                      id="purchase"
                      name="loanType"
                      value="purchase"
                      checked={loanType === 'purchase'}
                      onChange={() => setLoanType('purchase')}
                    />
                    <span className="radio-card">Purchase</span>
                  </label>

                  <label className="radio-option">
                    <input
                      type="radio"
                      id="refinance"
                      name="loanType"
                      value="refinance"
                      checked={loanType === 'refinance'}
                      onChange={() => setLoanType('refinance')}
                    />
                    <span className="radio-card">Refinance</span>
                  </label>
                </div>
              </fieldset>

              <FormInput
                label="Property Value"
                id="propertyValue"
                type="number"
                value={propertyValue}
                onChange={(event) =>
                  setPropertyValue(event.target.value)
                }
              />

              <FormInput
                label="Loan Amount"
                id="loanAmount"
                type="number"
                value={loanAmount}
                onChange={(event) =>
                  setLoanAmount(event.target.value)
                }
              />

              {loanType === 'refinance' && (
                <div className="form-group">
                  <label htmlFor="refinanceType">
                    Refinance Type
                  </label>

                  <select
                    id="refinanceType"
                    name="refinanceType"
                    value={refinanceType}
                    onChange={(event) =>
                      setRefinanceType(event.target.value)
                    }
                  >
                    <option value="">Select an option</option>
                    <option value="cashOut">Cash-Out</option>
                    <option value="rateTerm">Rate and Term</option>
                  </select>
                </div>
              )}

              <div className="form-group">
                <label htmlFor="loanProduct">
                  Loan Product
                </label>

                <select
                  id="loanProduct"
                  name="loanProduct"
                  value={loanProduct}
                  onChange={(event) =>
                    setLoanProduct(event.target.value)
                  }
                >
                  <option value="">Select an option</option>
                  <option value="dscr">
                    DSCR 30-Year Fixed
                  </option>
                  <option value="bridge">
                    Bridge Loan
                  </option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="propertyType">
                  Property Type
                </label>

                <select
                  id="propertyType"
                  name="propertyType"
                  value={propertyType}
                  onChange={(event) =>
                    setPropertyType(event.target.value)
                  }
                >
                  <option value="">Select an option</option>
                  <option value="singleFamily">
                    Single-Family Residence
                  </option>
                  <option value="twoToFour">
                    2–4 Unit Property
                  </option>
                  <option value="condo">
                    Condominium
                  </option>
                </select>
              </div>

              <FormInput
                label="Borrower Credit Score"
                id="creditScore"
                type="number"
                value={creditScore}
                onChange={(event) =>
                  setCreditScore(event.target.value)
                }
              />

              <div className="detail-item">
                <span>Loan-to-Value (LTV)</span>
                <strong>
                  {Number(propertyValue) > 0 &&
                  Number(loanAmount) > 0
                    ? `${ltv.toFixed(2)}%`
                    : 'Enter loan details'}
                </strong>
              </div>
            </form>
          </section>
        </div>

        {/* Automatic lender eligibility results */}
        <section className="content-card lender-section">
          <div className="card-heading">
            <h2>Lender Eligibility Matrix</h2>
            <p>
              Results update automatically using mock lender guidelines.
            </p>
          </div>

          {hasValidLoan && (
            <div className="detail-item">
              <span>Eligible Lenders</span>
              <strong>
                {eligibleCount} of {lenders.length}
              </strong>
            </div>
          )}

          <div className="table-wrapper">
            {!hasValidLoan ? (
              <div className="table-state">
                <h3>Your lender matches will appear here</h3>
                <p>Complete the loan scenario, including a valid property value, loan amount, and credit score, to evaluate lenders.</p>
              </div>
            ) : (
              <table className="lender-table">
                <thead>
                  <tr>
                    <th>Lender</th>
                    <th>Product</th>
                    <th>Minimum FICO</th>
                    <th>Maximum LTV</th>
                    <th>Eligibility</th>
                    <th>Reason</th>
                  </tr>
                </thead>

                <tbody>
                  {lenderResults.map((lender) => (
                    <tr key={lender.name}>
                      <td>{lender.name}</td>
                      <td>{lender.product}</td>
                      <td>{lender.minCreditScore}</td>
                      <td>{lender.maxLtv}%</td>

                      <td>
                        <span className={`eligibility-badge ${lender.eligible ? 'eligible' : 'ineligible'}`}>
                          {lender.eligible
                            ? 'Eligible'
                            : 'Ineligible'}
                        </span>
                      </td>

                      <td>
                        {lender.eligible
                          ? 'All mock requirements met'
                          : lender.reasons.join('; ')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

        </section>

      </div>
    </PageLayout>
  );
}
