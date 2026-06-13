import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: { padding: 30, fontSize: 12 },
  header: { borderBottom: '1px solid #ccc', paddingBottom: 10, marginBottom: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1e3a8a' },
  subtitle: { fontSize: 12, color: '#64748b', marginTop: 5 },
  section: { marginBottom: 15 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  label: { color: '#64748b', width: 100 },
  value: { fontWeight: 'bold' },
  footer: { position: 'absolute', bottom: 30, left: 30, right: 30, textAlign: 'center', color: '#64748b', fontSize: 10, borderTop: '1px solid #ccc', paddingTop: 10 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, paddingTop: 10, borderTop: '1px solid #ccc' },
  totalLabel: { fontSize: 14, fontWeight: 'bold' },
  totalValue: { fontSize: 14, fontWeight: 'bold', color: '#10b981' }
});

interface ReceiptProps {
  receiptNumber: string;
  date: string;
  studentName: string;
  admissionNumber: string;
  className: string;
  method: string;
  amount: number;
}

const ReceiptPDF: React.FC<ReceiptProps> = ({ receiptNumber, date, studentName, admissionNumber, className, method, amount }) => (
  <Document>
    <Page size="A5" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>EduManager Academy</Text>
        <Text style={styles.subtitle}>Official Payment Receipt</Text>
      </View>

      <View style={styles.section}>
        <View style={styles.row}>
          <Text style={styles.label}>Receipt No:</Text>
          <Text style={styles.value}>{receiptNumber}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Date:</Text>
          <Text style={styles.value}>{date}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={{ fontSize: 14, fontWeight: 'bold', marginBottom: 10 }}>Student Details</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Name:</Text>
          <Text style={styles.value}>{studentName}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Admission No:</Text>
          <Text style={styles.value}>{admissionNumber}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Class:</Text>
          <Text style={styles.value}>{className}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={{ fontSize: 14, fontWeight: 'bold', marginBottom: 10 }}>Payment Details</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Payment Method:</Text>
          <Text style={{ ...styles.value, textTransform: 'capitalize' }}>{method}</Text>
        </View>
        
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Amount Paid:</Text>
          <Text style={styles.totalValue}>GHS {amount.toFixed(2)}</Text>
        </View>
      </View>

      <Text style={styles.footer}>
        Thank you for your payment. This is a computer-generated document and does not require a signature.
      </Text>
    </Page>
  </Document>
);

export default ReceiptPDF;
