import { Check, X } from "lucide-react";

const PasswordCriteria = ({ password }) => {
  const criteria = [
    {
      label: "At least 8 characters",
      test: (password) => password.length >= 8,
    },
    {
      label: "Contains uppercase letter",
      test: (password) => /[A-Z]/.test(password),
    },
    {
      label: "Contains lowercase letter",
      test: (password) => /[a-z]/.test(password),
    },
    { label: "Contains number", test: (password) => /[0-9]/.test(password) },
    {
      label: "Contains special character",
      test: (password) => /[!@#$%^&*(),.?":{}|<>]/.test(password),
    },
  ];

  return (
    <div className="mt-2 space-y-1">
      {criteria.map((item) => {
        const isValid = item.test(password);
        return (
          <div key={item.label} className="flex items-center text-xs">
            {isValid ? (
              <Check className="size-4 text-green-500 mr-2" />
            ) : (
              <X className="size-4 text-gray-400 mr-2" />
            )}
            <span className={isValid ? "text-green-500" : "text-gray-400"}>
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};

const getPasswordStrength = (password) => {
  let strength = 0;
  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++;
  return strength;
};

const getStrengthText = (strength) => {
  if (strength === 0) return "Enter a password";
  if (strength === 1) return "Very weak";
  if (strength === 2) return "Weak";
  if (strength === 3) return "Fair";
  if (strength === 4) return "Good";
  return "Strong";
};

const getStrengthColor = (strength) => {
  if (strength === 0) return "bg-gray-200";
  if (strength === 1) return "bg-red-500";
  if (strength === 2) return "bg-red-400";
  if (strength === 3) return "bg-yellow-500";
  if (strength === 4) return "bg-yellow-400";
  return "bg-green-500";
};

const PasswordStrengthMeter = ({ password }) => {
  const strength = getPasswordStrength(password);

  return (
    <div className="mt-2">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-gray-400">Password strength</span>
        <span className="text-xs text-gray-400">
          {getStrengthText(strength)}
        </span>
      </div>

      <div className="flex space-x-1">
        {[...Array(5)].map((_, index) => (
          <div
            key={index}
            className={`h-1 w-1/5 rounded-full transition-colors duration-300 ${
              index < strength ? getStrengthColor(strength) : "bg-gray-200"
            }`}
          />
        ))}
      </div>
      <PasswordCriteria password={password} />
    </div>
  );
};

export default PasswordStrengthMeter;
