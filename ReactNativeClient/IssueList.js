import React, { useMemo, useState } from 'react';

import {
  ActivityIndicator,
  FlatList,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const GRAPHQL_URL = 'http://10.0.2.2:3000/graphql';

const dateRegex = new RegExp('^\\d\\d\\d\\d-\\d\\d-\\d\\d');

function jsonDateReviver(key, value) {
  if (dateRegex.test(value)) return new Date(value);
  return value;
}

async function graphQLFetch(query, variables = {}) {
  try {
    /****** Q4: Start Coding here. State the correct IP/port******/
    const response = await fetch(GRAPHQL_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables }),
    });
    /****** Q4: Code Ends here******/
    const body = await response.text();
    const result = JSON.parse(body, jsonDateReviver);

    if (result.errors) {
      const error = result.errors[0];
      if (error.extensions?.code === 'BAD_USER_INPUT') {
        const details = error.extensions?.exception?.errors?.join('\n ');
        alert(details ? `${error.message}:\n ${details}` : error.message);
      } else {
        alert(`${error.extensions?.code ?? 'GraphQL'}: ${error.message}`);
      }
    }
    return result.data;
  } catch (e) {
    alert(`Error in sending data to server: ${e.message}`);
  }
  return null;
}

function formatDate(dateValue) {
  if (!dateValue) return '';
  const date = dateValue instanceof Date ? dateValue : new Date(dateValue);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().slice(0, 10);
}

function IssueFilter() {
  const [statusFilter, setStatusFilter] = useState('');
  const [ownerFilter, setOwnerFilter] = useState('');

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>IssueFilter (Dummy)</Text>
      {/****** Q1: Start Coding here. ******/}
      <View style={styles.row}>
        <Text style={styles.label}>Status</Text>
        <TextInput
          style={styles.input}
          value={statusFilter}
          onChangeText={setStatusFilter}
          placeholder="New / Assigned / Fixed / Closed"
          placeholderTextColor="#6b7280"
          autoCapitalize="none"
        />
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Owner</Text>
        <TextInput
          style={styles.input}
          value={ownerFilter}
          onChangeText={setOwnerFilter}
          placeholder="e.g. Alice"
          placeholderTextColor="#6b7280"
          autoCapitalize="words"
        />
      </View>
      <View style={styles.helperRow}>
        <Text style={styles.helperText}>This UI does not filter data yet.</Text>
      </View>
      {/****** Q1: Code ends here ******/}
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#0b1220',
  },
  pageContent: {
    padding: 16,
    paddingBottom: 48,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#e5e7eb',
    marginBottom: 12,
  },
  section: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1f2937',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#e5e7eb',
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 10,
  },
  label: {
    width: 56,
    color: '#cbd5e1',
    fontSize: 13,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#374151',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    color: '#e5e7eb',
    backgroundColor: '#0b1220',
  },
  helperRow: {
    marginTop: 2,
  },
  helperText: {
    color: '#9ca3af',
    fontSize: 12,
  },
  tableHeader: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#1f2937',
    paddingBottom: 8,
    marginBottom: 6,
  },
  tableHeaderText: {
    color: '#cbd5e1',
    fontWeight: '700',
    fontSize: 12,
  },
  tableRow: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  tableRowPressed: {
    backgroundColor: '#0b1220',
  },
  cellText: {
    color: '#e5e7eb',
    fontSize: 12,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#374151',
    backgroundColor: '#0b1220',
  },
  badgeText: {
    color: '#cbd5e1',
    fontSize: 11,
    fontWeight: '700',
  },
  button: {
    backgroundColor: '#2563eb',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  buttonSecondary: {
    backgroundColor: '#0b1220',
    borderWidth: 1,
    borderColor: '#374151',
  },
  buttonSecondaryText: {
    color: '#e5e7eb',
  },
  statusRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
    marginBottom: 10,
  },
  statusChip: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#374151',
    backgroundColor: '#0b1220',
  },
  statusChipActive: {
    borderColor: '#60a5fa',
    backgroundColor: '#0b1b3a',
  },
  statusChipText: {
    color: '#cbd5e1',
    fontWeight: '700',
    fontSize: 12,
  },
  statusChipTextActive: {
    color: '#93c5fd',
  },
  divider: {
    height: 10,
  },
  tableCardHeader: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: '#1f2937',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    padding: 12,
    marginBottom: 0,
  },
  tableCardEmpty: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1f2937',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  tableCardRowWrap: {
    backgroundColor: '#111827',
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#1f2937',
  },
  tableCardRowLast: {
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
  },
});

function StatusBadge({ status }) {
  return (
    <View style={styles.badge}>
      <Text style={styles.badgeText}>{status}</Text>
    </View>
  );
}

function IssueRow({ issue, columns }) {
  /****** Q2: Coding Starts here. Create a row of data in a variable******/
  const created = useMemo(() => formatDate(issue.created), [issue.created]);
  /****** Q2: Coding Ends here.******/
  return (
    <Pressable
      onPress={() => {
        alert(
          `Issue #${issue.id}\nTitle: ${issue.title}\nOwner: ${issue.owner ?? ''}\nEffort: ${
            issue.effort ?? ''
          }\nStatus: ${issue.status}\nCreated: ${created}`,
        );
      }}
      style={({ pressed }) => [styles.tableRow, pressed && styles.tableRowPressed]}
    >
      {/****** Q2: Start Coding here. Add Logic to render a row  ******/}
      <View style={{ flex: columns.id }}>
        <Text style={styles.cellText}>{issue.id}</Text>
      </View>
      <View style={{ flex: columns.title }}>
        <Text style={styles.cellText} numberOfLines={1}>
          {issue.title}
        </Text>
      </View>
      <View style={{ flex: columns.owner }}>
        <Text style={styles.cellText} numberOfLines={1}>
          {issue.owner ?? ''}
        </Text>
      </View>
      <View style={{ flex: columns.effort }}>
        <Text style={styles.cellText}>{issue.effort ?? ''}</Text>
      </View>
      <View style={{ flex: columns.status, alignItems: 'flex-start' }}>
        <StatusBadge status={issue.status} />
      </View>
      {/****** Q2: Coding Ends here. ******/}
    </Pressable>
  );
}

function IssueTable({ issues, loading, onRefresh, header, footer }) {
  /****** Q2: Start Coding here. Add Logic to initalize table header  ******/
  const columns = useMemo(
    () => ({
      id: 0.8,
      title: 2.4,
      owner: 1.4,
      effort: 1,
      status: 1.3,
    }),
    [],
  );
  /****** Q2: Coding Ends here. ******/

  return (
    <View>
      {/****** Q2: Start Coding here to render the table header/rows.**********/}
      <View style={styles.tableCardHeader}>
        <Text style={styles.sectionTitle}>IssueTable</Text>
        <View style={styles.tableHeader}>
          <View style={{ flex: columns.id }}>
            <Text style={styles.tableHeaderText}>ID</Text>
          </View>
          <View style={{ flex: columns.title }}>
            <Text style={styles.tableHeaderText}>Title</Text>
          </View>
          <View style={{ flex: columns.owner }}>
            <Text style={styles.tableHeaderText}>Owner</Text>
          </View>
          <View style={{ flex: columns.effort }}>
            <Text style={styles.tableHeaderText}>Effort</Text>
          </View>
          <View style={{ flex: columns.status }}>
            <Text style={styles.tableHeaderText}>Status</Text>
          </View>
        </View>
      </View>

      {loading ? (
        <View style={{ paddingVertical: 12 }}>
          <ActivityIndicator />
        </View>
      ) : issues.length === 0 ? (
        <View style={styles.tableCardEmpty}>
          <Text style={{ color: '#9ca3af' }}>No issues found.</Text>
        </View>
      ) : (
        <FlatList
          data={issues}
          keyExtractor={item => String(item.id)}
          scrollEnabled={false}
          renderItem={({ item, index }) => {
            const isLast = index === issues.length - 1;
            return (
              <View style={[styles.tableCardRowWrap, isLast && styles.tableCardRowLast]}>
                <IssueRow issue={item} columns={columns} />
              </View>
            );
          }}
        />
      )}
      {/****** Q2: Coding Ends here. ******/}
    </View>
  );
}

  
  class IssueAdd extends React.Component {
    constructor() {
      super();
      this.handleSubmit = this.handleSubmit.bind(this);
      /****** Q3: Start Coding here. Create State to hold inputs******/
      this.state = {
        title: '',
        owner: '',
        effort: '',
        status: 'New',
      };
      /****** Q3: Code Ends here. ******/
    }
  
    /****** Q3: Start Coding here. Add functions to hold/set state input based on changes in TextInput******/
    setTitle(title) {
      this.setState({ title });
    }

    setOwner(owner) {
      this.setState({ owner });
    }

    setEffort(effort) {
      this.setState({ effort });
    }

    setStatus(status) {
      this.setState({ status });
    }
    /****** Q3: Code Ends here. ******/
    
    handleSubmit() {
      /****** Q3: Start Coding here. Create an issue from state variables and call createIssue. Also, clear input field in front-end******/
      const { title, owner, effort, status } = this.state;
      const trimmedTitle = title.trim();
      if (!trimmedTitle) {
        alert('Title is required.');
        return;
      }

      const effortValue = effort.trim() ? Number.parseInt(effort.trim(), 10) : null;
      if (effort.trim() && Number.isNaN(effortValue)) {
        alert('Effort must be a number.');
        return;
      }

      const issue = {
        title: trimmedTitle,
        owner: owner.trim() ? owner.trim() : null,
        effort: effortValue,
        status,
      };

      this.props.createIssue(issue);
      this.setState({ title: '', owner: '', effort: '', status: 'New' });
      /****** Q3: Code Ends here. ******/
    }
  
    render() {
      const statuses = ['New', 'Assigned', 'Fixed', 'Closed'];
      const { title, owner, effort, status } = this.state;
      return (
        <View style={styles.section}>
          {/****** Q3: Start Coding here. Create TextInput field, populate state variables. Create a submit button, and on submit, trigger handleSubmit.*******/}
          <Text style={styles.sectionTitle}>IssueAdd</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Title</Text>
            <TextInput
              style={styles.input}
              value={title}
              onChangeText={text => this.setTitle(text)}
              placeholder="e.g. Broken login screen"
              placeholderTextColor="#6b7280"
            />
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Owner</Text>
            <TextInput
              style={styles.input}
              value={owner}
              onChangeText={text => this.setOwner(text)}
              placeholder="e.g. Alice"
              placeholderTextColor="#6b7280"
              autoCapitalize="words"
            />
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Effort</Text>
            <TextInput
              style={styles.input}
              value={effort}
              onChangeText={text => this.setEffort(text)}
              placeholder="e.g. 3"
              placeholderTextColor="#6b7280"
              keyboardType="numeric"
            />
          </View>
          <View style={{ marginBottom: 6 }}>
            <Text style={[styles.label, { width: 'auto', marginBottom: 8 }]}>Status</Text>
            <View style={styles.statusRow}>
              {statuses.map(s => {
                const active = s === status;
                return (
                  <Pressable
                    key={s}
                    onPress={() => this.setStatus(s)}
                    style={[styles.statusChip, active && styles.statusChipActive]}
                  >
                    <Text style={[styles.statusChipText, active && styles.statusChipTextActive]}>
                      {s}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
          <Pressable onPress={this.handleSubmit} style={styles.button}>
            <Text style={styles.buttonText}>Add Issue</Text>
          </Pressable>
          {/****** Q3: Code Ends here. ******/}
        </View>
      );
    }
  }

class BlackList extends React.Component {
    constructor()
    {   super();
        this.handleSubmit = this.handleSubmit.bind(this);
        /****** Q4: Start Coding here. Create State to hold inputs******/
        this.state = { nameInput: '' };
        /****** Q4: Code Ends here. ******/
    }
    /****** Q4: Start Coding here. Add functions to hold/set state input based on changes in TextInput******/
    setNameInput(nameInput) {
      this.setState({ nameInput });
    }
    /****** Q4: Code Ends here. ******/

    async handleSubmit() {
      /****** Q4: Start Coding here. Create an issue from state variables and issue a query. Also, clear input field in front-end******/
      const nameInput = this.state.nameInput.trim();
      if (!nameInput) return;

      const query = `mutation addToBlacklist($nameInput: String!) {
        addToBlacklist(nameInput: $nameInput)
      }`;

      const data = await graphQLFetch(query, { nameInput });
      if (data) {
        this.setState({ nameInput: '' });
        alert(`Added "${nameInput}" to blacklist.`);
      }
      /****** Q4: Code Ends here. ******/
    }

    render() {
    const { nameInput } = this.state;
    return (
        <View style={styles.section}>
        {/****** Q4: Start Coding here. Create TextInput field, populate state variables. Create a submit button, and on submit, trigger handleSubmit.*******/}
          <Text style={styles.sectionTitle}>BlackList</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Owner</Text>
            <TextInput
              style={styles.input}
              value={nameInput}
              onChangeText={text => this.setNameInput(text)}
              placeholder="Owner to blacklist"
              placeholderTextColor="#6b7280"
              autoCapitalize="words"
            />
          </View>
          <Pressable onPress={this.handleSubmit} style={[styles.button, styles.buttonSecondary]}>
            <Text style={[styles.buttonText, styles.buttonSecondaryText]}>Add to Blacklist</Text>
          </Pressable>
        {/****** Q4: Code Ends here. ******/}
        </View>
    );
    }
}

export default class IssueList extends React.Component {
    constructor() {
        super();
        this.state = { issues: [], loading: false };
        this.createIssue = this.createIssue.bind(this);
        this.loadData = this.loadData.bind(this);
    }
    
    componentDidMount() {
    this.loadData();
    }

    async loadData() {
      this.setState({ loading: true });
      const query = `query {
          issueList {
          id title status owner
          created effort due
          }
      }`;

      const data = await graphQLFetch(query);
      if (data) {
        this.setState({ issues: data.issueList, loading: false });
        return;
      }
      this.setState({ loading: false });
    }

    async createIssue(issue) {
    const query = `mutation issueAdd($issue: IssueInputs!) {
        issueAdd(issue: $issue) {
        id
        }
    }`;

    const data = await graphQLFetch(query, { issue });
    if (data) {
        this.loadData();
    }
    }
    
    
    render() {
    return (
      <SafeAreaView style={styles.page}>
        <ScrollView contentContainerStyle={styles.pageContent}>
          {/****** Q1: Start Coding here. ******/}
          <Text style={styles.title}>Issue Tracker</Text>
          <IssueFilter />
          {/****** Q1: Code ends here ******/}

          {/****** Q2: Start Coding here. ******/}
          <IssueTable issues={this.state.issues} loading={this.state.loading} />
          {/****** Q2: Code ends here ******/}

          {/****** Q3: Start Coding here. ******/}
          <IssueAdd createIssue={this.createIssue} />
          {/****** Q3: Code Ends here. ******/}

          {/****** Q4: Start Coding here. ******/}
          <BlackList />
          {/****** Q4: Code Ends here. ******/}
        </ScrollView>
      </SafeAreaView>
    );
  }
}
