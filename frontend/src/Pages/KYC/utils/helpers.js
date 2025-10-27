// utils/helpers.js
import {
  Clock,
  CheckCircle,
  XCircle,
  Activity,
  User,
  CreditCard,
  DollarSign,
  Home,
  BarChart3,
  FileText,
  IndianRupee,
} from "lucide-react";
import { theme } from "./theme";

export const getStatusConfig = (status) => {
  const configs = {
    Pending: {
      color: theme.colors.warning,
      backgroundColor: theme.colors.warning + "15",
      borderColor: theme.colors.warning + "30",
      icon: Clock,
    },
    "Under Review": {
      color: theme.colors.info,
      backgroundColor: theme.colors.info + "15",
      borderColor: theme.colors.info + "30",
      icon: Activity,
    },
    Approved: {
      color: theme.colors.success,
      backgroundColor: theme.colors.success + "15",
      borderColor: theme.colors.success + "30",
      icon: CheckCircle,
    },
    Rejected: {
      color: theme.colors.error,
      backgroundColor: theme.colors.error + "15",
      borderColor: theme.colors.error + "30",
      icon: XCircle,
    },
  };
  return configs[status] || configs["Pending"];
};

export const getPriorityConfig = (priority) => {
  const configs = {
    High: {
      color: theme.colors.error,
      backgroundColor: theme.colors.error + "15",
    },
    Medium: {
      color: theme.colors.warning,
      backgroundColor: theme.colors.warning + "15",
    },
    Low: {
      color: theme.colors.success,
      backgroundColor: theme.colors.success + "15",
    },
  };
  return configs[priority] || configs["Medium"];
};

export const getDocumentIcon = (docType) => {
  const icons = {
    "Aadhaar Card": User,
    "PAN Card": CreditCard,
    "Income Proof": IndianRupee,
    "Address Proof": Home,
    "Bank Statement": BarChart3,
  };
  return icons[docType] || FileText;
};
